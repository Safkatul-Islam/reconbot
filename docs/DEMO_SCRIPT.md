# ReconBot Demo Script

**Target Duration:** 3:55 (under 4 minutes)

---

## 0:00 - 0:20 | Title Card + Problem Hook

**Visual:** Animated title card -- "ReconBot: Autonomous Data Reconciliation" with the Airia logo.

**Narration:**
> "Your CRM says the customer's name is Jon Smith. Billing says John Smith. JIRA says J. Smith. The invoice amount is $12,000 in one system and $12,500 in another. Sound familiar? Enterprise teams waste thousands of hours every year finding and fixing these discrepancies manually. ReconBot fixes that."

---

## 0:20 - 0:50 | Show the 3 Data Sources Side by Side

**Visual:** Split screen showing three browser tabs side by side:
- Left: Google Sheet labeled "CRM Data" with customer records
- Center: Google Sheet labeled "Billing Data" with invoice records
- Right: JIRA board with project tickets

**Action:** Slowly scroll through each source. Use cursor to highlight visible mismatches:
- Circle a name mismatch (Jon vs John)
- Circle an email mismatch (jon@ vs john@)
- Circle an amount mismatch ($12,000 vs $12,500)
- Point out a record that exists in CRM but is missing from Billing

**Narration:**
> "Here are three real systems: a CRM in Google Sheets, a Billing ledger, and a JIRA project board. Look closely -- names are misspelled, emails diverge, amounts don't match, and some records exist in one system but not the others. Finding all of these manually would take hours. Let's see what ReconBot can do."

---

## 0:50 - 1:10 | Show the Airia Agent Builder Flow

**Visual:** Switch to Airia Agent Studio. Show the agent architecture diagram:
- Commander agent at the top
- Scanner, Reconciler, Corrector, Reporter agents below
- Arrows showing the orchestration flow
- HITL approval gate highlighted

**Action:** Click into each agent briefly to show its configuration. Hover over the HITL node.

**Narration:**
> "ReconBot is built as a multi-agent system on the Airia platform. A Commander agent orchestrates four specialist agents: Scanner pulls data from all three systems, Reconciler cross-references every record, Corrector writes approved fixes back, and Reporter generates the audit trail. Notice the human-in-the-loop gate right here -- no correction is ever applied without your approval."

---

## 1:10 - 3:20 | Live Demo

### 1:10 - 1:25 | Trigger the Scan

**Visual:** Switch to the ReconBot chat widget.

**Action:** Type: `Scan all systems and find discrepancies`

**Narration:**
> "Let's trigger a full reconciliation. I'll ask ReconBot to scan all three systems."

---

### 1:25 - 1:45 | See Progress Updates

**Visual:** Chat widget showing real-time progress messages from the Commander agent:
- "Scanning CRM data... 47 records found."
- "Scanning Billing data... 43 records found."
- "Scanning JIRA data... 38 tickets found."
- "Cross-referencing records across all systems..."

**Narration:**
> "ReconBot scans all three systems simultaneously. It's pulling 47 CRM records, 43 billing records, and 38 JIRA tickets. Now it's cross-referencing everything."

---

### 1:45 - 2:10 | View Discrepancy Summary

**Visual:** Chat widget displays a formatted summary:
```
Reconciliation Complete.
14 discrepancies found:
  - 3 Critical (amount mismatches > $500)
  - 4 High (missing records)
  - 5 Medium (name/email mismatches)
  - 2 Low (status inconsistencies)
```

**Action:** Pause on the summary for 3-4 seconds so viewers can read it.

**Narration:**
> "Fourteen discrepancies found in seconds. Three are critical -- those are billing amount mismatches over five hundred dollars. Four are high severity -- records that exist in one system but are completely missing from another. Five medium, two low. Let's review the critical ones first."

---

### 2:10 - 2:45 | Review Top Discrepancies One by One

**Visual:** Chat widget shows the first critical discrepancy in detail:
```
CRITICAL #1: Amount Mismatch
  Customer: Acme Corp (ID: C-1042)
  CRM Amount:     $12,000
  Billing Amount: $12,500
  Confidence: 98%
  Recommendation: Update Billing to $12,000 (CRM is source of truth)

  [Approve] [Reject] [Skip]
```

**Action:** Click "Approve" on the first discrepancy.

**Narration:**
> "Here's the first critical discrepancy. Acme Corp shows twelve thousand in the CRM but twelve-five hundred in Billing. ReconBot recommends updating Billing to match the CRM, which is our source of truth. Confidence is 98%. I'll approve this one."

**Visual:** Second discrepancy appears. Similar format.

**Action:** Click "Reject" on the second one.

**Narration:**
> "This next one I'm going to reject -- I know this billing adjustment was intentional. ReconBot logs my decision either way for the audit trail."

**Visual:** Third discrepancy. Click "Approve."

**Narration:**
> "And I'll approve this third one. Let's apply the corrections."

---

### 2:45 - 3:00 | Watch Corrections Applied

**Visual:** Chat widget shows:
```
Applying 2 approved corrections...
  - Acme Corp billing amount updated: $12,500 -> $12,000 [Done]
  - GlobalTech email synced across CRM and JIRA [Done]
2 corrections applied successfully.
1 rejection logged.
```

**Narration:**
> "Two corrections applied in seconds. The rejected one is logged but untouched. Everything is tracked."

---

### 3:00 - 3:10 | See the Reconciliation Report

**Visual:** Chat widget displays the audit report summary:
```
Reconciliation Report
---------------------
Systems scanned:     3
Records analyzed:    128
Discrepancies found: 14
Corrections applied: 2
Rejections:          1
Pending review:      11
Full report: [Download PDF]
```

**Narration:**
> "And here's the full reconciliation report. Three systems scanned, 128 records analyzed, 14 discrepancies found, 2 corrected, 1 rejected, 11 still pending review. This report is your audit trail."

---

### 3:10 - 3:20 | Verify in Google Sheets

**Visual:** Switch to the Billing Google Sheet. Scroll to the Acme Corp row.

**Action:** Highlight the corrected cell showing $12,000 (previously $12,500).

**Narration:**
> "And if we switch over to the Billing sheet -- there it is. Acme Corp now shows twelve thousand, matching the CRM. The correction was written back automatically."

---

## 3:20 - 3:50 | Impact Statement + Closing

**Visual:** Clean slide with key metrics:
- "14 discrepancies found in under 60 seconds"
- "Zero false positives at Critical/High severity"
- "Full audit trail for every decision"
- "3 approval modes: auto, review, report-only"

**Narration:**
> "ReconBot found 14 discrepancies across three systems in under a minute -- work that would take a human team hours or days. Every discrepancy is scored by severity and confidence. Every decision is logged for compliance. And with three approval modes, teams can start in report-only mode and gradually trust the system to auto-apply high-confidence fixes. This is autonomous data reconciliation, built on Airia, with humans always in the loop."

---

## 3:50 - 4:00 | End Card

**Visual:** End card with:
- "ReconBot" logo/title
- "Built on Airia"
- Team name
- GitHub URL
- "Try it: [Airia Community Link]"

**Narration:**
> "ReconBot. Built on Airia. Try it today."

---

## Production Notes

- **Screen resolution:** Record at 1920x1080 minimum
- **Browser:** Use Chrome with a clean profile (no bookmarks bar, no extensions visible)
- **Font size:** Increase default zoom to 125% so text is readable in the video
- **Mouse movements:** Move slowly and deliberately; pause on key elements for 2-3 seconds
- **Audio:** Record narration separately with a quality microphone, then sync in editing
- **Transitions:** Use simple cross-fades between sections, no flashy transitions
- **Captions:** Add subtitles for accessibility
