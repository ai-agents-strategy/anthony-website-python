# Job Hunt Tooling

Workflows and tools for scraping job descriptions and turning them into tailored resume variants.

## Firecrawl setup

Use the Firecrawl CLI for live job description scraping. Install once globally:

```bash
npx -y firecrawl-cli@latest init --all --browser
```

For sessions without browser auth, set the API key directly:

```bash
export FIRECRAWL_API_KEY=fc-...
```

Scraped outputs are written to `.firecrawl/` for local inspection only. That directory is ignored by Git.

## Scraping a job description

Given a job posting URL, extract clean markdown:

```bash
mkdir -p .firecrawl
firecrawl scrape "https://jobs.example.com/post/..." -o .firecrawl/example-jd.md
```

Read the output, then pull the actual requirements: title, compensation range, location, responsibilities, required skills, and nice-to-haves.

## Tailoring a resume variant

After scraping:

1. Create a new exported resume object in `src/data/resume.ts` for the visual version.
2. Create a matching entry in `src/data/resumeAts.ts` for the ATS version.
3. Add the ATS slug to `atsVariants` so it appears on `/resume/ats`.
4. Create `src/pages/resume/{slug}.astro` for the visual page.
5. Update `src/components/ResumeLayout.astro` with a link in the variant picker.
6. Document the new URLs in `lat.md/pages.md`.
7. Run `npm run build`, then `lat check`, then commit and push.

## SQLite application tracker

Track applications in `data/job-applications.db` using `scripts/job-tracker.py`.

Add an application:

```bash
python scripts/job-tracker.py add \
  --company "micro1" \
  --role "Enterprise Client Partner" \
  --url "https://jobs.micro1.ai/post/..." \
  --source "referral" \
  --resume "enterprise-client-partner" \
  --contact-name "Hiring Team" \
  --notes "JD scraped on 2026-06-24"
```

List all applications:

```bash
python scripts/job-tracker.py list
```

Show follow-ups due today or earlier:

```bash
python scripts/job-tracker.py followup
```

Update a status:

```bash
python scripts/job-tracker.py update --id 1 --status interview
```

Show statistics:

```bash
python scripts/job-tracker.py stats
```

The database file is ignored by Git and lives in `data/job-applications.db`.

## Compensation handling

Do not publish a salary target on the public resume pages. Keep compensation flexible and discuss only in direct conversations with recruiters. Anchor to the role's posted range rather than a personal floor when the role is clearly above it.
