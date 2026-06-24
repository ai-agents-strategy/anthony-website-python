#!/usr/bin/env python3
"""Lightweight SQLite job-application tracker.

Usage:
    python scripts/job-tracker.py add \
        --company "micro1" \
        --role "Enterprise Client Partner" \
        --url "https://jobs.micro1.ai/post/..." \
        --source "referral" \
        --resume "enterprise-client-partner"

    python scripts/job-tracker.py list
    python scripts/job-tracker.py update --id 1 --status interview
    python scripts/job-tracker.py followup
    python scripts/job-tracker.py stats
"""

import argparse
import sqlite3
import sys
from datetime import datetime, timedelta
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "data" / "job-applications.db"
DB_PATH.parent.mkdir(parents=True, exist_ok=True)

STATUSES = [
    "identified", "applied", "screening", "interview", "offer",
    "rejected", "ghosted", "withdrawn",
]

CHANNELS = ["linkedin", "email", "none"]


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company TEXT NOT NULL,
            role TEXT NOT NULL,
            url TEXT,
            source TEXT,
            resume_used TEXT,
            status TEXT CHECK(status IN ("identified","applied","screening","interview","offer","rejected","ghosted","withdrawn")),
            applied_date TEXT,
            follow_up_date TEXT,
            follow_up_channel TEXT CHECK(follow_up_channel IN ("linkedin","email","none")),
            contact_name TEXT,
            contact_linkedin TEXT,
            notes TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    conn.commit()
    conn.close()


def connect():
    init_db()
    return sqlite3.connect(DB_PATH)


def cmd_add(args):
    applied = args.applied_date or datetime.now().strftime("%Y-%m-%d")
    follow_up = args.follow_up_date or (datetime.strptime(applied, "%Y-%m-%d") + timedelta(days=7)).strftime("%Y-%m-%d")
    conn = connect()
    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO applications
        (company, role, url, source, resume_used, status, applied_date, follow_up_date, follow_up_channel, contact_name, contact_linkedin, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            args.company,
            args.role,
            args.url,
            args.source,
            args.resume,
            args.status or "applied",
            applied,
            follow_up,
            args.follow_up_channel or "linkedin",
            args.contact_name,
            args.contact_linkedin,
            args.notes,
        ),
    )
    conn.commit()
    print(f"Added application #{cur.lastrowid}: {args.role} at {args.company}")
    conn.close()


def cmd_list(args):
    conn = connect()
    cur = conn.cursor()
    status_filter = args.status
    query = "SELECT id, company, role, status, applied_date, follow_up_date, follow_up_channel, resume_used, source FROM applications"
    params = []
    if status_filter:
        query += " WHERE status = ?"
        params.append(status_filter)
    query += " ORDER BY applied_date DESC, id DESC"
    cur.execute(query, params)
    rows = cur.fetchall()
    if not rows:
        print("No applications found.")
        return
    print(f"{'ID':<4} {'Company':<18} {'Role':<26} {'Status':<12} {'Applied':<12} {'Follow-up':<12} {'Channel':<10} {'Resume':<24} {'Source':<12}")
    print("-" * 150)
    for row in rows:
        print(f"{row[0]:<4} {row[1]:<18} {row[2]:<26} {row[3]:<12} {row[4]:<12} {row[5]:<12} {row[6]:<10} {row[7] or '':<24} {row[8] or '':<12}")
    conn.close()


def cmd_update(args):
    conn = connect()
    cur = conn.cursor()
    updates = []
    params = []
    if args.status:
        if args.status not in STATUSES:
            print(f"Invalid status. Choose from: {', '.join(STATUSES)}")
            sys.exit(1)
        updates.append("status = ?")
        params.append(args.status)
    if args.follow_up_date:
        updates.append("follow_up_date = ?")
        params.append(args.follow_up_date)
    if args.follow_up_channel:
        if args.follow_up_channel not in CHANNELS:
            print(f"Invalid channel. Choose from: {', '.join(CHANNELS)}")
            sys.exit(1)
        updates.append("follow_up_channel = ?")
        params.append(args.follow_up_channel)
    if args.notes:
        updates.append("notes = ?")
        params.append(args.notes)
    if args.resume:
        updates.append("resume_used = ?")
        params.append(args.resume)
    if not updates:
        print("No fields to update.")
        sys.exit(1)
    params.append(args.id)
    cur.execute(f"UPDATE applications SET {', '.join(updates)} WHERE id = ?", params)
    conn.commit()
    if cur.rowcount == 0:
        print(f"No application found with id {args.id}")
    else:
        print(f"Updated application #{args.id}")
    conn.close()


def cmd_followup(args):
    today = datetime.now().strftime("%Y-%m-%d")
    conn = connect()
    cur = conn.cursor()
    cur.execute(
        """
        SELECT id, company, role, status, follow_up_date, follow_up_channel, contact_name, contact_linkedin
        FROM applications
        WHERE follow_up_date <= ? AND status NOT IN ("offer", "rejected", "ghosted", "withdrawn")
        ORDER BY follow_up_date ASC
        """,
        (today,),
    )
    rows = cur.fetchall()
    if not rows:
        print("No follow-ups due today or earlier.")
        return
    print(f"Follow-ups due by {today}:")
    print(f"{'ID':<4} {'Company':<18} {'Role':<26} {'Status':<12} {'Due':<12} {'Channel':<10} {'Contact':<20} {'LinkedIn'}")
    print("-" * 130)
    for row in rows:
        print(f"{row[0]:<4} {row[1]:<18} {row[2]:<26} {row[3]:<12} {row[4]:<12} {row[5]:<10} {row[6] or '':<20} {row[7] or ''}")
    conn.close()


def cmd_stats(args):
    conn = connect()
    cur = conn.cursor()
    cur.execute("SELECT COUNT(*) FROM applications")
    total = cur.fetchone()[0]
    cur.execute(
        """
        SELECT status, COUNT(*) FROM applications GROUP BY status ORDER BY COUNT(*) DESC
        """
    )
    by_status = cur.fetchall()
    cur.execute(
        """
        SELECT source, COUNT(*) FROM applications WHERE source IS NOT NULL GROUP BY source ORDER BY COUNT(*) DESC
        """
    )
    by_source = cur.fetchall()
    conn.close()

    print(f"Total applications: {total}")
    print("\nBy status:")
    for status, count in by_status:
        print(f"  {status:<12} {count}")
    if by_source:
        print("\nBy source:")
        for source, count in by_source:
            print(f"  {source or 'unknown':<12} {count}")


def main():
    parser = argparse.ArgumentParser(description="Job application tracker")
    sub = parser.add_subparsers(dest="command", required=True)

    add = sub.add_parser("add", help="Add a new application")
    add.add_argument("--company", required=True)
    add.add_argument("--role", required=True)
    add.add_argument("--url")
    add.add_argument("--source")
    add.add_argument("--resume", required=True)
    add.add_argument("--status", choices=STATUSES, default="applied")
    add.add_argument("--applied-date")
    add.add_argument("--follow-up-date")
    add.add_argument("--follow-up-channel", choices=CHANNELS, default="linkedin")
    add.add_argument("--contact-name")
    add.add_argument("--contact-linkedin")
    add.add_argument("--notes")
    add.set_defaults(func=cmd_add)

    ls = sub.add_parser("list", help="List applications")
    ls.add_argument("--status", choices=STATUSES)
    ls.set_defaults(func=cmd_list)

    up = sub.add_parser("update", help="Update an application")
    up.add_argument("--id", type=int, required=True)
    up.add_argument("--status", choices=STATUSES)
    up.add_argument("--follow-up-date")
    up.add_argument("--follow-up-channel", choices=CHANNELS)
    up.add_argument("--resume")
    up.add_argument("--notes")
    up.set_defaults(func=cmd_update)

    fu = sub.add_parser("followup", help="List applications needing follow-up")
    fu.set_defaults(func=cmd_followup)

    st = sub.add_parser("stats", help="Show application statistics")
    st.set_defaults(func=cmd_stats)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
