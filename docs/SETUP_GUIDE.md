# ReconBot Setup Guide

Step-by-step instructions for deploying ReconBot on the Airia platform. Budget roughly **90 minutes** for the full setup.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Google Sheets Setup](#2-google-sheets-setup-20-min)
3. [JIRA Setup](#3-jira-setup-20-min)
4. [Airia Account Setup](#4-airia-account-setup-15-min)
5. [Building Agents in Airia](#5-building-agents-in-airia)
6. [Deploying the Chat Widget](#6-deploying-the-chat-widget)
7. [Testing](#7-testing)
8. [Publishing to Airia Community](#8-publishing-to-airia-community)
9. [Resetting Demo Data](#9-resetting-demo-data)

---

## 1. Prerequisites

Before you start, make sure you have:

- [ ] A **Google account** (for Google Sheets)
- [ ] An **Atlassian account** (for JIRA -- free tier is fine)
- [ ] An **Airia account** (sign up at [explore.airia.com](https://explore.airia.com))
- [ ] **Python 3.10+** installed (for the seeding and reset scripts)
- [ ] **Git** installed (to clone this repo)

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

---

## 2. Google Sheets Setup (20 min)

You will create two Google Sheets that act as ReconBot's CRM and Billing data sources.

### 2a. Create the CRM sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Click **Blank spreadsheet**
3. Rename it to **ReconBot-CRM** (click the title in the top-left)
4. Go to **File > Import > Upload** and select `data/crm_customers.csv` from this repo
5. Choose **Replace current sheet**, then click **Import data**
6. Verify you see columns: `CustomerID, CustomerName, ContactEmail, Phone, Status, AssignedRep, ContractValue`

### 2b. Create the Billing sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Click **Blank spreadsheet**
3. Rename it to **ReconBot-Billing**
4. Go to **File > Import > Upload** and select `data/billing_invoices.csv`
5. Choose **Replace current sheet**, then click **Import data**
6. Verify you see columns: `InvoiceID, CustomerID, CustomerName, Amount, DueDate, PaymentStatus, BillingEmail`

### 2c. Note down both Sheet IDs

Look at the URL of each sheet. It looks like this:

```
https://docs.google.com/spreadsheets/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ/edit
                                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                       This is the Sheet ID
```

Save these values -- you will need them for the `.env` file and Airia tool configuration:

- [ ] CRM Sheet ID: `___________________________`
- [ ] Billing Sheet ID: `___________________________`

### 2d. Share with service account (if using service account auth)

If you plan to use a Google service account for API access:

1. Open each sheet
2. Click **Share** (top-right)
3. Paste your service account email (e.g., `recon-bot@your-project.iam.gserviceaccount.com`)
4. Set permission to **Editor**
5. Click **Send**

---

## 3. JIRA Setup (20 min)

### 3a. Create a free JIRA instance

1. Go to [atlassian.com/software/jira/free](https://www.atlassian.com/software/jira/free)
2. Click **Get it free**
3. Follow the prompts to create your site (e.g., `yourname.atlassian.net`)

### 3b. Create the NEXUS project

1. In JIRA, click **Projects** in the top navigation
2. Click **Create project**
3. Choose **Scrum** or **Kanban** (either works)
4. Set the project name to **NEXUS**
5. Verify the project key is `NEXUS` (it should auto-populate)
6. Click **Create**

### 3c. Create an API token

1. Go to [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Click **Create API token**
3. Label it `ReconBot`
4. Copy the token immediately -- you cannot view it again

Save these values:

- [ ] JIRA Base URL: `https://yourname.atlassian.net`
- [ ] JIRA Email: your Atlassian account email
- [ ] JIRA API Token: `___________________________`

### 3d. Seed the issues

**Option A -- Automated (recommended):**

Create a `.env` file in the project root:

```env
JIRA_BASE_URL=https://yourname.atlassian.net
JIRA_EMAIL=you@example.com
JIRA_API_TOKEN=your-api-token-here
JIRA_PROJECT_KEY=NEXUS
```

Then run:

```bash
python scripts/seed_jira.py
```

This creates all 11 issues with correct summaries, labels, and statuses.

**Option B -- Manual:**

Create 11 issues in the NEXUS project using the data in `data/jira_issues.json`. For each issue:

| Key | Summary | Assignee | Status | Label | Story Points |
|-----|---------|----------|--------|-------|-------------|
| NEXUS-1 | Acme Corp - Platform Migration | Sarah Chen | In Progress | C-101 | 13 |
| NEXUS-2 | Globex Industries - API Integration | Maria Lopez | In Progress | C-102 | 8 |
| NEXUS-3 | Initech - Dashboard Setup | Sarah Chen | Done | C-103 | 5 |
| NEXUS-4 | Umbrella Ltd - Security Audit | Maria Lopez | In Progress | C-104 | 8 |
| NEXUS-5 | Wayne Enterprises - Full Deployment | James Wilson | To Do | C-105 | 21 |
| NEXUS-6 | Stark Industries - Support Contract | Maria Lopez | In Progress | C-106 | 3 |
| NEXUS-7 | Cyberdyne Systems - ML Pipeline | James Wilson | In Progress | C-107 | 13 |
| NEXUS-8 | Soylent Corp - Data Migration | James Wilson | In Progress | C-108 | 8 |
| NEXUS-9 | Massive Dynamic - Enterprise Setup | Sarah Chen | In Progress | C-110 | 21 |
| NEXUS-10 | Weyland-Yutani - Compliance Review | James Wilson | In Progress | C-111 | 13 |
| NEXUS-11 | Tyrell Corp - AI Module | Maria Lopez | In Progress | C-112 | 8 |

Add the customer label (e.g., `C-101`) to each issue's Labels field. Include Story Points in the description if the custom field is not available on free tier.

---

## 4. Airia Account Setup (15 min)

### 4a. Sign up

1. Go to [explore.airia.com](https://explore.airia.com)
2. Click **Sign Up** and create your account

### 4b. Create a project

1. From the Airia dashboard, click **Create Project** (or **New Project**)
2. Name it **ReconBot**
3. Add a description: "Multi-agent system for cross-platform data reconciliation"

### 4c. Select models

In your project settings, enable the models you want to use:

- **GPT-4o** -- recommended as primary model
- **GPT-4o-mini** -- good as a cost-effective fallback
- **Claude Sonnet** -- use if available in your Airia tier

### 4d. Add credentials / integrations

You need to connect three services. In Airia, go to **Integrations** or **Credentials** (under project settings):

**Google Sheets:**
- Auth type: OAuth2 or Service Account
- If Service Account: upload your JSON key file
- Scopes needed: `https://www.googleapis.com/auth/spreadsheets`

**JIRA:**
- Auth type: API Token (Basic Auth)
- Email: your Atlassian account email
- API Token: the token from step 3c
- Base URL: `https://yourname.atlassian.net`

**Slack (optional, for Slack deployment):**
- Auth type: Bot Token
- You will need a Slack app with `chat:write` scope
- Only required if you want to deploy ReconBot as a Slack bot

---

## 5. Building Agents in Airia

You will create five agents/pipelines. Build them in the order listed below because later agents reference earlier ones.

### 5a. Scanner Agent

The Scanner reads all three data sources and outputs raw data as structured JSON.

1. In Agent Studio, click **Create New Agent** (or **New Pipeline**)
2. Name it **Scanner**
3. Open `agents/scanner.md` from this repo and paste its contents into the **System Prompt** field
4. Add the following tools:
   - **Google Sheets Read** -- connect to the **ReconBot-CRM** sheet (use the CRM Sheet ID)
   - **Google Sheets Read** -- connect to the **ReconBot-Billing** sheet (use the Billing Sheet ID)
   - **JIRA Search** -- configure with JQL: `project=NEXUS ORDER BY key ASC`
5. Set the output format to **JSON**
6. Save the agent

### 5b. Reconciler Agent

The Reconciler takes raw data from the Scanner and identifies discrepancies using pure LLM reasoning.

1. Create a new agent named **Reconciler**
2. Open `agents/reconciler.md` and paste its contents into the **System Prompt** field
3. No external tools needed -- this agent uses LLM reasoning only
4. Input: structured JSON (received from Scanner output)
5. Save the agent

### 5c. Corrector Agent

The Corrector writes approved fixes back to the source systems.

1. Create a new agent named **Corrector**
2. Open `agents/corrector.md` and paste its contents into the **System Prompt** field
3. Add the following tools:
   - **Google Sheets Write** -- connect to the **ReconBot-CRM** sheet (Editor permission required)
   - **Google Sheets Write** -- connect to the **ReconBot-Billing** sheet (Editor permission required)
   - **JIRA Update Issue** -- uses the JIRA credentials from step 4d
4. Save the agent

### 5d. Reporter Agent

The Reporter generates a human-readable summary of findings and actions taken.

1. Create a new agent named **Reporter**
2. Open `agents/reporter.md` and paste its contents into the **System Prompt** field
3. Optionally add a **Google Drive** create-document tool (for saving reports as Google Docs)
4. Save the agent

### 5e. Orchestrator Agent (Main Flow)

The Orchestrator is the top-level agent that coordinates all others.

1. Create a new agent named **Orchestrator**
2. Open `agents/orchestrator.md` and paste its contents into the **System Prompt** field
3. Add **nested agent calls** to each of the four agents above:
   - Scanner
   - Reconciler
   - Corrector
   - Reporter
4. Configure the flow:
   - Scanner runs first, output feeds into Reconciler
   - After Reconciler, add **conditional branching** for human-in-the-loop (HITL) options:
     - **Auto-approve all** -- sends all fixes to Corrector at once
     - **Review one-by-one** -- add a **loop node** that presents each discrepancy and waits for user approval before sending to Corrector
     - **Skip corrections** -- goes directly to Reporter
   - Reporter runs last, summarizing everything
5. Save the agent

---

## 6. Deploying the Chat Widget

1. In Airia, navigate to your **Orchestrator** agent
2. Go to **Interface** or **Deploy** options
3. Select **Chat Widget**
4. Connect it to the Orchestrator pipeline
5. Customize the appearance:
   - Title: **ReconBot**
   - Greeting message: "Hello! I'm ReconBot. I can scan your CRM, Billing, and JIRA data for discrepancies and help you fix them. Type **Run reconciliation scan** to get started."
   - Primary color: `#1a237e` (deep blue)
   - Accent color: `#00c853` (green)
6. Click **Deploy** or **Save**

---

## 7. Testing

### Quick smoke test

1. Open the Chat Widget
2. Type: **Run reconciliation scan**
3. Wait for the Scanner to pull data from all three sources
4. Verify the Reconciler identifies **14 discrepancies** (see `data/discrepancies_reference.json` for the full list)

### Discrepancies you should see

| # | Type | Severity | Customer | What to look for |
|---|------|----------|----------|-----------------|
| 1 | Name mismatch | Low | C-101 | "Acme Corp" vs "Acme Corporation" |
| 2 | Email mismatch | Medium | C-102 | `mike@globex.com` vs `mike@globex.net` |
| 3 | Amount mismatch | High | C-103 | Contract $200k vs Invoice $180k |
| 4 | Status conflict | High | C-103 | Active in CRM but Overdue in Billing |
| 5 | Name mismatch | Low | C-105 | "Wayne Enterprises" vs "Wayne Enterprise" |
| 6 | Amount mismatch | Critical | C-106 | Churned ($0) but billed $45k |
| 7 | Status conflict | Critical | C-106 | Churned in CRM, Paid in Billing, In Progress in JIRA |
| 8 | Name mismatch | Low | C-108 | "Soylent Corp" vs "Soylent Corporation" |
| 9 | Status conflict | Medium | C-109 | Paused in CRM but Paid in Billing |
| 10 | Email mismatch | Medium | C-110 | `walter@massive.com` vs `walt@massive.com` |
| 11 | Missing record | High | C-113 | Invoice exists but no CRM record |
| 12 | Assignee mismatch | Medium | C-102 | CRM says James Wilson, JIRA says Maria Lopez |
| 13 | Assignee mismatch | Medium | C-107 | CRM says Sarah Chen, JIRA says James Wilson |
| 14 | Missing record | Medium | C-109 | CRM customer with no JIRA issue |

### Test the approval flow

1. When prompted, choose **Review one-by-one**
2. Approve a few corrections, reject others
3. Verify approved corrections are written back:
   - Google Sheets cells are updated
   - JIRA issue fields are updated
4. Verify the final report reflects which items were approved, rejected, or skipped

---

## 8. Publishing to Airia Community

1. In Airia, open your **Orchestrator** agent
2. Click **Publish** (or look under the agent's menu for a publish option)
3. Select **Publish to Community**
4. Fill in the details:
   - **Name:** ReconBot
   - **Description:** Multi-agent system that reconciles CRM, Billing, and JIRA data -- detects discrepancies and applies corrections with human-in-the-loop approval
   - **Tags:** `data-reconciliation`, `multi-agent`, `enterprise`, `google-sheets`, `jira`
5. Set visibility to **Public**
6. Click **Publish**
7. Copy the Community URL -- you will need it for the Devpost submission

---

## 9. Resetting Demo Data

After a demo run, the Corrector agent will have fixed discrepancies in your Google Sheets and JIRA. To restore the original data (with all 14 discrepancies intact) for the next demo:

### Option A -- Automated reset (Google Sheets only)

Make sure your `.env` file has:

```env
CRM_SHEET_ID=your-crm-sheet-id
BILLING_SHEET_ID=your-billing-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY=path/to/service_account.json
```

Then run:

```bash
python scripts/reset_demo_data.py
```

This overwrites both Google Sheets with the original CSV data.

### Option B -- Manual reset

1. Open each Google Sheet
2. Select all data (Ctrl+A) and delete it
3. Re-import the CSV files:
   - `data/crm_customers.csv` into ReconBot-CRM
   - `data/billing_invoices.csv` into ReconBot-Billing

### JIRA reset

JIRA issues need to be reset manually if any were modified:

1. Delete all issues in the NEXUS project
2. Re-run `python scripts/seed_jira.py`

---

## Environment Variables Reference

All scripts use a `.env` file in the project root. Here is the full list:

```env
# JIRA (required for seed_jira.py)
JIRA_BASE_URL=https://yourname.atlassian.net
JIRA_EMAIL=you@example.com
JIRA_API_TOKEN=your-api-token
JIRA_PROJECT_KEY=NEXUS

# Google Sheets (required for reset_demo_data.py)
CRM_SHEET_ID=your-crm-sheet-id
BILLING_SHEET_ID=your-billing-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY=service_account.json
```

**Do not commit the `.env` file or service account key to version control.**

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `seed_jira.py` fails with 401 | Double-check your JIRA email and API token. Make sure you are using the token, not your password. |
| `seed_jira.py` fails with 404 | Verify `JIRA_BASE_URL` includes the full domain (e.g., `https://yourname.atlassian.net`) and the NEXUS project exists. |
| Google Sheets tool cannot read data | Make sure the sheet is shared with the service account email (Editor access). |
| Scanner returns empty data | Verify the Sheet IDs are correct and the JIRA JQL query (`project=NEXUS ORDER BY key ASC`) returns results. |
| Fewer than 14 discrepancies found | The LLM may miss some. Check the model temperature and system prompt. Compare against `data/discrepancies_reference.json`. |
| Corrector fails to write | Confirm the Google Sheets tool has write (Editor) permission and the JIRA tool has issue-edit permission. |
| `reset_demo_data.py` fails | Ensure `GOOGLE_SERVICE_ACCOUNT_KEY` points to a valid JSON key file and both Sheet IDs are set. |
