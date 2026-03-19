"""Seed JIRA with demo issues for the ReconBot hackathon project.

Creates 11 JIRA issues in the NEXUS project with predefined demo data
including customer labels, story points, and assignees.
"""

import sys
from dataclasses import dataclass
from typing import Tuple

import requests
from dotenv import load_dotenv
import os


@dataclass(frozen=True)
class JiraConfig:
    base_url: str
    email: str
    api_token: str
    project_key: str


@dataclass(frozen=True)
class DemoIssue:
    summary: str
    assignee_name: str
    status: str
    customer_label: str
    story_points: int


DEMO_ISSUES: Tuple[DemoIssue, ...] = (
    DemoIssue("Acme Corp - Platform Migration", "Sarah Chen", "In Progress", "C-101", 13),
    DemoIssue("Globex Industries - API Integration", "Maria Lopez", "In Progress", "C-102", 8),
    DemoIssue("Initech - Dashboard Setup", "Sarah Chen", "Done", "C-103", 5),
    DemoIssue("Umbrella Ltd - Security Audit", "Maria Lopez", "In Progress", "C-104", 8),
    DemoIssue("Wayne Enterprises - Full Deployment", "James Wilson", "To Do", "C-105", 21),
    DemoIssue("Stark Industries - Support Contract", "Maria Lopez", "In Progress", "C-106", 3),
    DemoIssue("Cyberdyne Systems - ML Pipeline", "James Wilson", "In Progress", "C-107", 13),
    DemoIssue("Soylent Corp - Data Migration", "James Wilson", "In Progress", "C-108", 8),
    DemoIssue("Massive Dynamic - Enterprise Setup", "Sarah Chen", "In Progress", "C-110", 21),
    DemoIssue("Weyland-Yutani - Compliance Review", "James Wilson", "In Progress", "C-111", 13),
    DemoIssue("Tyrell Corp - AI Module", "Maria Lopez", "In Progress", "C-112", 8),
)


def load_config() -> JiraConfig:
    """Load JIRA configuration from environment variables."""
    load_dotenv()

    base_url = os.getenv("JIRA_BASE_URL")
    email = os.getenv("JIRA_EMAIL")
    api_token = os.getenv("JIRA_API_TOKEN")
    project_key = os.getenv("JIRA_PROJECT_KEY", "NEXUS")

    missing = []
    if not base_url:
        missing.append("JIRA_BASE_URL")
    if not email:
        missing.append("JIRA_EMAIL")
    if not api_token:
        missing.append("JIRA_API_TOKEN")

    if missing:
        print(f"Error: Missing required environment variables: {', '.join(missing)}")
        print("Please set them in your .env file.")
        sys.exit(1)

    return JiraConfig(
        base_url=base_url.rstrip("/"),
        email=email,
        api_token=api_token,
        project_key=project_key,
    )


def find_assignee_account_id(config: JiraConfig, session: requests.Session, display_name: str) -> str | None:
    """Look up a JIRA user's accountId by display name.

    Returns the accountId string or None if not found.
    """
    url = f"{config.base_url}/rest/api/3/user/search"
    try:
        resp = session.get(url, params={"query": display_name})
        resp.raise_for_status()
        users = resp.json()
        for user in users:
            if user.get("displayName") == display_name:
                return user.get("accountId")
    except requests.RequestException as exc:
        print(f"  Warning: Could not look up user '{display_name}': {exc}")
    return None


def build_issue_payload(config: JiraConfig, issue: DemoIssue, assignee_account_id: str | None) -> dict:
    """Build the JIRA issue creation payload.

    Story points are included in the description as a fallback for
    JIRA free tier which may not support custom fields.
    """
    description_text = (
        f"Customer: {issue.customer_label}\n"
        f"Story Points: {issue.story_points}\n"
        f"Status Target: {issue.status}"
    )

    payload = {
        "fields": {
            "project": {"key": config.project_key},
            "summary": issue.summary,
            "issuetype": {"name": "Task"},
            "labels": [issue.customer_label],
            "description": {
                "version": 1,
                "type": "doc",
                "content": [
                    {
                        "type": "paragraph",
                        "content": [
                            {"type": "text", "text": description_text}
                        ],
                    }
                ],
            },
        }
    }

    if assignee_account_id:
        payload["fields"]["assignee"] = {"accountId": assignee_account_id}

    # Attempt to set story_points via common custom field name
    # This may fail on free tier; the value is also in the description
    payload["fields"]["story_points"] = issue.story_points

    return payload


def create_issue(config: JiraConfig, session: requests.Session, payload: dict) -> dict | None:
    """Create a single JIRA issue. Returns the response JSON or None on failure."""
    url = f"{config.base_url}/rest/api/3/issue"
    try:
        resp = session.post(url, json=payload)

        # If story_points field is rejected, retry without it
        if resp.status_code == 400 and "story_points" in payload.get("fields", {}):
            fields_without_sp = {k: v for k, v in payload["fields"].items() if k != "story_points"}
            retry_payload = {"fields": fields_without_sp}
            resp = session.post(url, json=retry_payload)

        resp.raise_for_status()
        return resp.json()
    except requests.RequestException as exc:
        print(f"  Error creating issue: {exc}")
        if hasattr(exc, "response") and exc.response is not None:
            print(f"  Response body: {exc.response.text}")
        return None


def transition_issue(config: JiraConfig, session: requests.Session, issue_key: str, target_status: str) -> bool:
    """Transition an issue to the target status if it differs from the default.

    Returns True if the transition succeeded or was not needed.
    """
    if target_status == "To Do":
        return True  # Default status, no transition needed

    url = f"{config.base_url}/rest/api/3/issue/{issue_key}/transitions"
    try:
        resp = session.get(url)
        resp.raise_for_status()
        transitions = resp.json().get("transitions", [])

        target_transition = None
        for t in transitions:
            if t["name"].lower() == target_status.lower():
                target_transition = t
                break

        if target_transition is None:
            print(f"  Warning: No transition found for status '{target_status}'")
            return False

        resp = session.post(url, json={"transition": {"id": target_transition["id"]}})
        resp.raise_for_status()
        return True
    except requests.RequestException as exc:
        print(f"  Warning: Could not transition to '{target_status}': {exc}")
        return False


def seed_all_issues(config: JiraConfig) -> None:
    """Create all demo issues in JIRA."""
    session = requests.Session()
    session.auth = (config.email, config.api_token)
    session.headers.update({
        "Content-Type": "application/json",
        "Accept": "application/json",
    })

    # Pre-fetch assignee account IDs
    unique_names = tuple(set(issue.assignee_name for issue in DEMO_ISSUES))
    assignee_map: dict[str, str | None] = {}
    for name in unique_names:
        account_id = find_assignee_account_id(config, session, name)
        assignee_map[name] = account_id
        if account_id:
            print(f"Found user '{name}' -> {account_id}")
        else:
            print(f"Warning: Could not find accountId for '{name}' - issues will be unassigned")

    print(f"\nCreating {len(DEMO_ISSUES)} issues in project {config.project_key}...\n")

    created_count = 0
    for idx, issue in enumerate(DEMO_ISSUES, start=1):
        print(f"[{idx}/{len(DEMO_ISSUES)}] Creating: {issue.summary}")

        assignee_id = assignee_map.get(issue.assignee_name)
        payload = build_issue_payload(config, issue, assignee_id)
        result = create_issue(config, session, payload)

        if result is None:
            print(f"  FAILED to create issue.\n")
            continue

        issue_key = result.get("key", "UNKNOWN")
        print(f"  Created: {issue_key}")

        if issue.status != "To Do":
            transitioned = transition_issue(config, session, issue_key, issue.status)
            if transitioned:
                print(f"  Transitioned to: {issue.status}")

        created_count += 1
        print()

    print(f"Done. Created {created_count}/{len(DEMO_ISSUES)} issues.")


def main() -> None:
    """Entry point for JIRA seeding script."""
    config = load_config()
    print(f"JIRA Base URL: {config.base_url}")
    print(f"Project Key:   {config.project_key}")
    print(f"Email:         {config.email}\n")
    seed_all_issues(config)


if __name__ == "__main__":
    main()
