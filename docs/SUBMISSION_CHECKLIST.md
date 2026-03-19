# ReconBot Submission Checklist

## Agent Functionality

- [ ] Agent works end-to-end in Airia (scan, reconcile, approve, correct, report)
- [ ] Chat Widget deployed and accessible via public URL
- [ ] All 5 agents configured and tested (Commander, Scanner, Reconciler, Corrector, Reporter)
- [ ] Human-in-the-loop approval gate works correctly
- [ ] Corrections write back to Google Sheets successfully
- [ ] JIRA integration reads and updates tickets
- [ ] Audit report generates with accurate summary statistics

## Demo Video

- [ ] Demo video recorded (under 4 minutes)
- [ ] Video covers: problem, architecture, live demo, impact statement
- [ ] Audio is clear and narration matches visuals
- [ ] All text on screen is legible at 1080p
- [ ] Demo video uploaded to YouTube (public or unlisted)
- [ ] YouTube URL copied and ready for submission

## Demo Data

- [ ] Demo data reset to original state (discrepancies present)
- [ ] CRM Google Sheet has test records with known mismatches
- [ ] Billing Google Sheet has test records with known mismatches
- [ ] JIRA board has test tickets with known mismatches
- [ ] All 14 expected discrepancies are detectable in the demo data

## Airia Community

- [ ] Agent published to Airia Community
- [ ] Airia Community URL copied and ready for submission
- [ ] Agent description and metadata filled in on Community page

## Devpost Submission

- [ ] Devpost project created
- [ ] Project name: ReconBot
- [ ] Project description written (use DEVPOST_SUBMISSION.md)
- [ ] Demo video URL added
- [ ] Airia Community URL added
- [ ] GitHub repo URL added
- [ ] "Built With" technologies listed
- [ ] All required fields completed
- [ ] Submission reviewed by at least one team member

## Repository

- [ ] GitHub repo is public
- [ ] GitHub repo linked in Devpost submission
- [ ] README.md is up to date with setup instructions
- [ ] All credentials are in .env (not committed to repo)
- [ ] .gitignore includes .env and sensitive files
- [ ] No API keys, tokens, or secrets in committed code
- [ ] Code is clean and well-organized

## Final Verification

- [ ] Run the full workflow one more time before submitting
- [ ] Verify Chat Widget is accessible from an incognito browser window
- [ ] Verify YouTube video is viewable without sign-in (if unlisted)
- [ ] Verify all links in the Devpost submission work
- [ ] Screenshot the final Devpost submission for records
