---
title: "Campaign Analytics Dashboard"
description: "A lightweight Streamlit dashboard for tracking campaign performance metrics across channels, built for marketing teams who don't want to wait for BI."
stack: ["Python", "Streamlit", "pandas", "plotly"]
status: "wip"
repoUrl: "https://github.com/christmantoro/campaign-analytics-dashboard"
featured: true
---

## What it does

A self-hosted Streamlit dashboard that gives marketing teams a single view of:

- Spend, clicks, and impressions by campaign and channel
- Revenue and pipeline influenced by each channel
- Week-over-week performance comparisons
- ROAS and CPL by source

No BI tool required. No waiting for a data team to build a report. Upload your CSVs or connect to Google Sheets and the dashboard updates automatically.

## Why I built this

Marketing teams often wait days for BI dashboards to be updated or for data analysts to pull reports. For decisions that need to happen this week, that's too slow.

This dashboard is designed to be set up in 30 minutes using data you already export. It's not a replacement for proper BI infrastructure — it's a bridge that lets you move faster.

## Screenshot

*(Dashboard screenshot coming soon)*

## Usage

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
