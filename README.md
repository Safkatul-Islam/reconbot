# ReconBot

**Cross-System Data Reconciliation AI Agent** | Built on [Airia](https://airia.com)

ReconBot is a multi-agent system that autonomously detects and fixes data discrepancies across enterprise systems (CRM, Billing, Project Management). It uses nested AI agents with human-in-the-loop approval to ensure corrections are accurate and auditable.

## Problem

Enterprises run dozens of SaaS tools. Customer data drifts between CRM, billing, and project management — names don't match, emails diverge, amounts conflict, records go missing. Teams waste 10+ hours/week manually finding and fixing these discrepancies.

## Solution

ReconBot scans multiple systems simultaneously, identifies every discrepancy, proposes corrections with confidence scores, and applies fixes only after human approval. It generates a full audit trail for compliance.

## Architecture

```
User (Chat / Slack)
    |
    v
Orchestrator Agent --- coordinates the full workflow
    |
    +-- Scanner Agent -------- reads CRM, Billing, JIRA
    +-- Reconciler Agent ----- compares data, finds mismatches
    +-- HITL Gate ------------ human approves/rejects fixes
    +-- Corrector Agent ------ writes approved fixes back
    +-- Reporter Agent ------- generates audit report
```

## Discrepancy Types Detected

- Name mismatches across systems
- Email inconsistencies
- Amount/value conflicts
- Status contradictions
- Missing records (exists in one system but not another)
- Assignee mismatches between CRM and project tools

## Tech Stack

- **Airia Platform** — Agent orchestration, tool integrations, HITL
- **Google Sheets** — CRM and Billing data stores
- **JIRA Cloud** — Project management data
- **Python** — Airia SDK integration and data seeding scripts

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials
2. `pip install -r requirements.txt`
3. See `docs/SETUP_GUIDE.md` for full setup instructions

## Project Structure

```
reconbot/
  data/          -- Demo data CSV files
  agents/        -- Agent system prompts for Airia
  scripts/       -- Python helper scripts
  docs/          -- Setup guide, demo script, submission materials
```

## Hackathon

Built for the [Airia AI Agents Hackathon](https://airia-hackathon.devpost.com/) — Track 2: Active Agents.
