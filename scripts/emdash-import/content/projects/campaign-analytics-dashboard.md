---
title: "Meta Ads Campaign Dashboard"
description: "A self-hosted Streamlit dashboard built for Meta advertisers — real-time ROAS, CPL, and revenue by campaign, without waiting on a BI team or paying for expensive tools."
stack: ["Python", "Streamlit", "pandas", "plotly"]
status: "wip"
repoUrl: "https://github.com/christmantoro/campaign-analytics-dashboard"
featured: true
problemStatement: "Meta advertisers wait days for BI dashboards to update or for data analysts to pull reports. By the time the data arrives, the ad budget is already spent. Decisions that need to happen this week happen next month."
businessImpact: "Gives Meta advertisers same-day visibility into campaign performance without relying on BI teams or expensive tools. Enables faster budget reallocation, quicker identification of underperforming Meta campaigns, and ROAS and CPL decisions at the speed ad budgets actually move."
beforeAfter: "Days waiting for data → real-time Meta dashboard. Multiple ad platform logins → single view. Gut-feel budget decisions → ROAS and CPL by Meta campaign, visible instantly."
---

## The Problem

Meta ads move fast. Data moves slow.

You launch a campaign on Monday. By Wednesday you want to know: is this working? Should we shift budget? Which ad set is actually converting?

But the BI dashboard was last updated Friday. The data analyst is tied up until Thursday. Your Google Sheets pivot table broke again. So you make the decision with incomplete information — or worse, gut feel.

This is not a tooling problem. It's a **timing problem**. By the time you see the data, the ad budget is already spent.

## The Solution

A self-hosted Streamlit dashboard that gives you Meta campaign visibility in **30 minutes**, not 3 days.

Single view of:
- Spend, clicks, and impressions by Meta campaign and ad set
- Revenue and pipeline influenced by each campaign
- Week-over-week performance comparisons
- ROAS and CPL by source — visible instantly

No BI tool required. No waiting for a data team. Upload your CSVs or connect to Google Sheets and the dashboard updates.

## Before / After

| Before | After |
|--------|-------|
| Wait 2-3 days for BI/data analyst | Same-day Meta dashboard, 30 min setup |
| Log into 3+ ad platforms for data | Single view across all campaigns |
| Budget decisions based on gut feel | ROAS and CPL by Meta campaign, visible instantly |
| "Can someone pull the numbers?" | "The dashboard is updated. Let's decide." |

## Who this is for

- Meta advertisers who need faster visibility than their BI stack provides
- Marketing managers making weekly budget allocation decisions
- Teams who can't justify expensive BI tools but need structured campaign analytics

## How to use it

```bash
git clone https://github.com/christmantoro/campaign-analytics-dashboard
cd campaign-analytics-dashboard
pip install -r requirements.txt
streamlit run app.py
```

Open `http://localhost:8501` in your browser. Upload your data files using the sidebar.

## Data format

The dashboard expects CSV files with these columns:

| Column | Type | Description |
|--------|------|-------------|
| date | date | YYYY-MM-DD format |
| campaign | string | Campaign name |
| channel | string | Channel (Google, Meta, etc.) |
| spend | float | Ad spend in local currency |
| clicks | int | Total clicks |
| impressions | int | Total impressions |

Revenue and pipeline columns are optional but enable ROAS calculations.

## Current status

Work in progress. Core spend and traffic metrics work. Revenue attribution is the next milestone.

## Related

This dashboard is the natural next step after automating your reports. Start with [Marketing Report Automation](/projects/marketing-report-automation/) to get structured data flowing, then add the dashboard layer for real-time visibility.
