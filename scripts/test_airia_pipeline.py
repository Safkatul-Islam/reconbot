"""Test an Airia pipeline execution via the REST API.

Usage:
    python test_airia_pipeline.py <pipeline_id> "Run reconciliation scan"
"""

import sys
import os
from dataclasses import dataclass

import requests
from dotenv import load_dotenv


@dataclass(frozen=True)
class AiriaConfig:
    api_key: str
    project_id: str
    base_url: str


def load_config() -> AiriaConfig:
    """Load Airia configuration from environment variables."""
    load_dotenv()

    api_key = os.getenv("AIRIA_API_KEY")
    project_id = os.getenv("AIRIA_PROJECT_ID")
    base_url = os.getenv("AIRIA_BASE_URL", "https://api.airia.com")

    missing = []
    if not api_key:
        missing.append("AIRIA_API_KEY")
    if not project_id:
        missing.append("AIRIA_PROJECT_ID")

    if missing:
        print(f"Error: Missing required environment variables: {', '.join(missing)}")
        print("Please set them in your .env file.")
        sys.exit(1)

    return AiriaConfig(
        api_key=api_key,
        project_id=project_id,
        base_url=base_url.rstrip("/"),
    )


def run_pipeline(config: AiriaConfig, pipeline_id: str, input_text: str) -> dict:
    """Send a message to an Airia pipeline and return the response.

    Args:
        config: Airia API configuration.
        pipeline_id: The ID of the pipeline to execute.
        input_text: The message/prompt to send to the pipeline.

    Returns:
        The parsed JSON response from the pipeline.

    Raises:
        requests.RequestException: If the API call fails.
    """
    url = f"{config.base_url}/v1/pipeline/{pipeline_id}/execute"

    headers = {
        "X-API-Key": config.api_key,
        "Content-Type": "application/json",
        "Accept": "application/json",
    }

    payload = {
        "projectId": config.project_id,
        "input": input_text,
    }

    response = requests.post(url, json=payload, headers=headers, timeout=120)
    response.raise_for_status()
    return response.json()


def print_response(result: dict) -> None:
    """Print the pipeline response in a readable format."""
    output = result.get("output", result.get("result", result.get("response", "")))
    status = result.get("status", "unknown")

    print(f"\nStatus: {status}")
    print(f"Output:\n{output}")

    # Print any additional metadata if present
    metadata_keys = [k for k in result if k not in ("output", "result", "response", "status")]
    if metadata_keys:
        print("\nMetadata:")
        for key in metadata_keys:
            print(f"  {key}: {result[key]}")


def parse_args(argv: list[str]) -> tuple[str, str]:
    """Parse command line arguments.

    Returns:
        A tuple of (pipeline_id, message).
    """
    if len(argv) < 3:
        print("Usage: python test_airia_pipeline.py <pipeline_id> <message>")
        print('Example: python test_airia_pipeline.py abc-123 "Run reconciliation scan"')
        sys.exit(1)

    return argv[1], " ".join(argv[2:])


def main() -> None:
    """Entry point for Airia pipeline test script."""
    pipeline_id, message = parse_args(sys.argv)
    config = load_config()

    print(f"Airia Base URL:  {config.base_url}")
    print(f"Project ID:      {config.project_id}")
    print(f"Pipeline ID:     {pipeline_id}")
    print(f"Message:         {message}")
    print("\nSending request...")

    try:
        result = run_pipeline(config, pipeline_id, message)
        print_response(result)
    except requests.Timeout:
        print("Error: Request timed out after 120 seconds.")
        sys.exit(1)
    except requests.RequestException as exc:
        print(f"Error: API request failed: {exc}")
        if hasattr(exc, "response") and exc.response is not None:
            print(f"Response body: {exc.response.text}")
        sys.exit(1)


if __name__ == "__main__":
    main()
