# ReconBot

**Autonomous Multi-Agent Data Reconciliation for the Enterprise**

---

## Inspiration

Every enterprise runs on data spread across dozens of systems. CRM says one thing, billing says another, project management says a third. We watched operations teams at mid-size companies burn 2,000+ hours per year manually cross-referencing spreadsheets, chasing down mismatched records, and fixing data that silently drifted out of sync. The cost is not just time -- it is billing errors that erode revenue, compliance violations that invite audits, and broken customer experiences that drive churn. We asked: what if an AI system could do this continuously, accurately, and with full human oversight?

## What it does

ReconBot is a multi-agent AI system built on the Airia platform that autonomously scans enterprise data sources, identifies discrepancies, and applies corrections -- all with human approval before any change is made.

### How it works

1. **Scan** -- ReconBot connects to 3+ enterprise systems simultaneously (CRM, Billing, JIRA) and pulls the latest records.
2. **Reconcile** -- It cross-references records across systems, detecting 8 types of discrepancies: name mismatches, email divergence, amount inconsistencies, status conflicts, assignee mismatches, missing records, duplicate entries, and stale data.
3. **Score** -- Every discrepancy is assigned a severity level (Critical / High / Medium / Low) and a confidence score, so teams know exactly what to fix first.
4. **Approve** -- A human-in-the-loop gate ensures no correction is applied without explicit approval. Three modes are available: auto-apply high-confidence fixes, review one-by-one, or report-only.
5. **Correct** -- Approved fixes are written back to the source systems automatically.
6. **Report** -- A comprehensive audit report is generated with every discrepancy found, every action taken, and recommendations for preventing future drift.

### Key Features

- Scans 3+ systems simultaneously (CRM, Billing, JIRA)
- Detects 8 types of discrepancies (name, email, amount, status, assignee, missing records, duplicates, stale data)
- Severity scoring (Critical / High / Medium / Low) with confidence levels (0-100%)
- 3 approval modes: auto-apply high-confidence, review one-by-one, report only
- Writes corrections back to source systems after approval
- Generates comprehensive audit report with actionable recommendations
- Full audit trail for compliance and governance

## How we built it

ReconBot uses a **nested multi-agent architecture** on the Airia platform:

| Agent | Role |
|-------|------|
| **Commander** | Orchestrates the full reconciliation workflow, delegates to specialist agents, manages the human-in-the-loop approval gate |
| **Scanner** | Connects to each data source (Google Sheets for CRM/Billing, JIRA Cloud API for project data), normalizes records into a common schema |
| **Reconciler** | Cross-references normalized records, applies fuzzy matching and rule-based logic to detect discrepancies, assigns severity and confidence scores |
| **Corrector** | Takes approved fixes and writes them back to the appropriate source system via API |
| **Reporter** | Compiles all findings into a structured audit report with summary statistics, detailed discrepancy list, and prevention recommendations |

### Technology Stack

- **Airia Platform** -- Agent Studio for building and orchestrating agents, nested agent architecture for modularity, HITL flow logic for approval gates, and tool integrations for external APIs
- **Google Sheets API** -- CRM and Billing data sources (simulating enterprise systems)
- **JIRA Cloud API** -- Project management data source
- **Python** -- Airia SDK integration, helper scripts for data normalization and testing

## Challenges we ran into

- **Fuzzy matching at scale** -- Deciding when "Jon Smith" and "John Smith" are the same person required tuning confidence thresholds carefully to avoid false positives while still catching real discrepancies.
- **Human-in-the-loop UX** -- Presenting discrepancies in a way that lets reviewers make fast, informed decisions without information overload. We solved this with severity-based prioritization and clear side-by-side comparisons.
- **Write-back safety** -- Ensuring corrections are applied atomically and that partial failures do not leave data in an inconsistent state across systems.

## Accomplishments that we're proud of

- **14 discrepancies detected** across 3 systems in a single scan, with zero false positives at the Critical/High severity level
- **End-to-end automation** from scan to correction in under 60 seconds
- **Full audit trail** that satisfies compliance requirements out of the box
- **Three approval modes** that let teams choose their comfort level, from fully automated to fully manual

## What we learned

- Airia's nested agent architecture is exceptionally well-suited for multi-step enterprise workflows where each step requires specialized logic
- Human-in-the-loop is not just a safety feature -- it builds trust and accelerates adoption in enterprise settings
- Data reconciliation is a universal pain point: every company we talked to during the hackathon immediately recognized the problem

## What's next for ReconBot

- **More integrations** -- Salesforce, HubSpot, QuickBooks, NetSuite, Stripe
- **Scheduled scans** -- Continuous reconciliation on a daily/weekly cadence rather than on-demand
- **Learning from approvals** -- Use historical approval/rejection patterns to improve confidence scoring over time
- **Slack/Teams notifications** -- Alert the right team when critical discrepancies are found
- **Multi-tenant SaaS** -- Package ReconBot as a product that any operations team can deploy in minutes

## Built With

- Airia Platform (Agent Studio, Nested Agents, HITL Flow Logic, Tool Integrations)
- Google Sheets API
- JIRA Cloud API
- Python (Airia SDK)

## Target Users

- **Operations teams** managing customer and project data across multiple tools
- **Finance teams** reconciling billing and invoicing data across systems
- **IT teams** responsible for data integrity and system-of-record governance
- **Compliance teams** requiring audit trails for data changes and corrections
