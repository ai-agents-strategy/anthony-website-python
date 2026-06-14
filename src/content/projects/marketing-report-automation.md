---
title: "Marketing Report Automation"
description: "Python scripts that pull data from multiple marketing sources, clean and merge it, and output formatted weekly reports."
stack: ["Python", "pandas", "openpyxl", "Google Sheets API"]
status: "active"
repoUrl: "https://github.com/christmantoro/marketing-report-automation"
featured: true
---

## What it does

Automates weekly marketing performance reports by:

1. Pulling data from CRM exports, ad platforms, and analytics sources
2. Cleaning and normalizing inconsistent date formats and column names
3. Merging all sources into a unified weekly summary
4. Writing a formatted Excel file with summary tables and charts

## The problem it solves

Manual weekly reporting involves the same steps every time: export from platform A, export from platform B, paste into master sheet, fix formatting, recalculate. This is automatable and should be automated.

A typical weekly report that takes 2-3 hours manually takes under 60 seconds with this script.

## Usage

```bash
git clone https://github.com/christmantoro/marketing-report-automation
cd marketing-report-automation
pip install -r requirements.txt

# Add your data files to /data
python report.py --week 2026-W24
```

The script reads CSV files from the `/data` directory, processes them, and outputs a formatted `.xlsx` report.

## Configuration

Edit `config.yaml` to set:

- Source file paths and expected column names
- Date range for the report
- Which metrics to include in the summary

## What's next

- Direct API connections (no more manual CSV exports)
- Email delivery via SendGrid
- Slack summary post

## Related

See the companion article: [Automating Marketing Reports with Python](/writing/automating-marketing-reports-with-python).
