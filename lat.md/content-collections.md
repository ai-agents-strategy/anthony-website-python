# Content Collections

Defined in `src/content.config.ts`. Four collections — two active, two ready for Phase 2.

## posts

Directory: `src/content/posts/`  
Route: `/writing/[slug]`

| Field | Type | Notes |
|-------|------|-------|
| title | string | required |
| description | string | required, used in list view and meta |
| publishedAt | date | coerced from string |
| updatedAt | date | optional |
| tags | string[] | default `[]`, shown as badges |
| featured | boolean | default `false`, used on homepage |
| draft | boolean | default `false`, drafts excluded from all pages |

Three starter posts:
- `why-learning-python-for-marketing.md` — origin story, featured
- `automating-marketing-reports-with-python.md` — practical tutorial, featured
- `python-data-ai-sales-background.md` — perspective piece

## projects

Directory: `src/content/projects/`  
Route: `/projects/[slug]`  
Listed at: `/open-source`

| Field | Type | Notes |
|-------|------|-------|
| title | string | required |
| description | string | required |
| stack | string[] | tech badges |
| status | enum | `active` \| `wip` \| `archived` |
| repoUrl | string (url) | optional, links to GitHub |
| demoUrl | string (url) | optional |
| articleSlug | string | optional, cross-link to a writing post |
| featured | boolean | shown on homepage when true |

Two starter projects:
- `marketing-report-automation.md` — active, Python + pandas + openpyxl
- `campaign-analytics-dashboard.md` — wip, Python + Streamlit + plotly

## case-studies (Phase 2)

Directory: `src/content/case-studies/`  
Schema: `title`, `description`, `publishedAt`, `tags[]`, `repoUrl?`, `featured`  
Currently empty — placeholder page at `/case-studies`.

## notes (Phase 2)

Directory: `src/content/notes/`  
Schema: `title`, `description?`, `publishedAt`, `tags[]`  
Currently empty — no page yet.
