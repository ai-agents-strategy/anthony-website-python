---
title: "Marketing Report Automation"
description: "Python scripts that replace 3 hours of manual weekly reporting with a 90-second automated process."
stack: ["Python", "pandas", "openpyxl", "Google Sheets API"]
status: "active"
repoUrl: "https://github.com/christmantoro/marketing-report-automation"
featured: true
problemStatement: "Marketing teams spend 2-3 hours every week pulling the same data, formatting the same spreadsheets, and emailing the same report. This is expensive, error-prone, and demoralizing."
businessImpact: "Transforms weekly reporting from a manual chore into a scheduled process. Teams get consistent, accurate reports without human hours. Free up marketing staff to actually analyze the data instead of assembling it."
beforeAfter: "3 hours manual work → 90 seconds automated. Error-prone copy-paste → reproducible script. Scattered data exports → single unified report."
---

## The Problem

Every Monday morning, the same ritual: export CSV from the CRM, export CSV from the ad platform, open the master spreadsheet, paste data, fix formatting errors because column names changed again, recalculate formulas that broke, then email the report to leadership.

This takes **2-3 hours every week**. Multiply by 52 weeks and you have **130-156 hours per year** spent on work a computer can do.

The real cost is not just time — it's **attention**. While your team is copy-pasting, they're not analyzing. While they're fixing broken formulas, they're not identifying which campaigns are underperforming.

## The Solution

A Python script that:

1. Reads data files from `/data` (CSV exports from any platform)
2. Automatically cleans inconsistent date formats and column names
3. Merges all sources into a unified weekly summary
4. Outputs a formatted `.xlsx` file with summary tables and charts
5. Runs in **under 90 seconds**

## Before / After

| Before | After |
|--------|-------|
| 3 hours manual assembly per week | 90 seconds, fully automated |
| Copy-paste errors in every report | Reproducible, tested script |
| Scattered data across 3+ platforms | Single unified report |
| "I spent all morning on reports" | "The report is ready at 8 AM, every Monday" |

## How to use it

```bash
git clone https://github.com/christmantoro/marketing-report-automation
cd marketing-report-automation
pip install -r requirements.txt

# Add your CSV exports to /data
python report.py --week 2026-W24
```

The script reads all CSV files from the `/data` directory, processes them using the rules defined in `config.yaml`, and outputs a formatted `.xlsx` report.

## Configuration

Edit `config.yaml` to set:

- Source file paths and expected column names
- Date range for the report
- Which metrics to include in the summary
- Output formatting preferences

## Who this is for

- Marketing teams spending more than 1 hour per week on manual reporting
- Marketing managers who want consistent, error-free reports without relying on a data team
- Small teams who can't justify a BI tool but need structured reporting

## What's next

- Direct API connections (no more manual CSV exports)
- Email delivery via SendGrid (report lands in inbox automatically)
- Slack summary post for team visibility

## Related

Read the full write-up: [Automating Marketing Reports with Python](/writing/automating-marketing-reports-with-python).
