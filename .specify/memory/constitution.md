<!--
SYNC IMPACT REPORT
==================
Version change: N/A → 1.0.0 (initial ratification)
Added sections:
  - Core Principles I–V (Read-Only Integrity, Visual Excellence,
    Standardized Data Formatting, No Popups, Scope Integrity)
  - Data & Schema Standards
  - UI/UX Constraints
  - Governance
Modified principles: N/A (initial document)
Removed sections: N/A (initial document)
Templates reviewed:
  - .specify/templates/plan-template.md ✅ aligned (constitution check
    gates reference this constitution)
  - .specify/templates/spec-template.md ✅ aligned (read-only scope
    must be reflected in user stories; no write-path acceptance criteria)
  - .specify/templates/tasks-template.md ✅ aligned (T005
    authentication/authorization task type is permanently out of scope;
    must not appear in generated tasks)
  - .specify/templates/constitution-template.md ✅ source template
    (no changes needed)
Deferred TODOs: None — all fields resolved.
-->

# JobOpportunitiesDashboard Constitution

## Core Principles

### I. Read-Only Integrity (NON-NEGOTIABLE)

The dashboard is strictly a read-only surface. No user accounts,
authentication, authorization, session management, or identity providers
MUST ever be introduced. No API endpoint, UI control, or background
service MUST allow creation, editing, deletion, or any mutation of job
data. Every user interaction — search, filter, sort, navigate — MUST
leave the data store in an identical state to before the interaction.
Any feature proposal that introduces a write operation MUST be rejected
without exception.

### II. Visual Excellence & Responsiveness (NON-NEGOTIABLE)

Every component MUST be polished, modern, and professional. The
interface MUST be fully responsive across mobile, tablet, and desktop
breakpoints, with no degraded or unstyled states at any viewport size.
Light mode and dark mode MUST receive equal design attention; theming
is not optional for any component. Smooth CSS transitions and animations
are REQUIRED for all interactive states (hover, focus, card expand,
filter changes, page transitions). A component is NOT considered
complete until it is visually verified in both color schemes.

### III. Standardized Data Formatting (NON-NEGOTIABLE)

All data presented to users MUST conform to these fixed formats:

- **Salary**: MUST be displayed as an abbreviated currency range —
  `€50k-€75k`. Raw numeric values, full words, or any other format are
  PROHIBITED in the UI.
- **Dates**: MUST be displayed as relative human-readable time —
  `2 days ago`, `3 hours ago`. ISO dates, formatted absolute dates, and
  timestamp strings are PROHIBITED in the UI.
- **Database schema**: MUST use `snake_case` for all table and column
  names — `job_title`, `company_name`, `salary_min`, `salary_max`,
  `posted_at`, etc. Deviations require a documented amendment.

Formatting helpers MUST be applied at the presentation layer and MUST
NOT be bypassed for any reason including edge cases or null values.

### IV. No Modal or Popup Windows (NON-NEGOTIABLE)

All content MUST be rendered inline or through standard page navigation.
Modal dialogs, popup windows, overlay sheets, toast-based confirmations
requiring user action, and drawer-style modals are PROHIBITED for all
user interactions. Detail views, filter panels, expanded job cards, and
auxiliary content MUST render within the natural document flow or as a
dedicated page/route. There are no exceptions to this rule.

### V. Scope Integrity

The dashboard MUST remain focused on its single stated purpose:
surfacing job opportunities for browsing, searching, and filtering.
YAGNI (You Aren't Gonna Need It) principles apply strictly. Speculative
features, admin tooling, job-submission forms, user profiles, saved
searches persisted server-side, or notification systems are permanently
out of scope. Every proposed feature MUST be evaluated against the
question: "Does this directly help a user discover or view job
opportunities?" If the answer is no, the feature MUST be deferred or
rejected.

## Data & Schema Standards

- All database identifiers MUST use `snake_case`; no `camelCase` or
  `PascalCase` column names are permitted.
- Minimum required job record fields: `job_title`, `company_name`,
  `salary_min`, `salary_max`, `posted_at`. Any schema change that
  removes or renames these fields requires a constitution amendment.
- A dedicated formatting utility MUST exist for salary display:
  it MUST accept `salary_min` and `salary_max` integers and return
  a string of the form `€{n}k-€{m}k`.
- A dedicated formatting utility MUST exist for date display:
  it MUST accept a timestamp and return a relative time string.
- No raw database field values MUST be rendered directly in the UI
  without passing through the appropriate formatting utility first.
- Database queries MUST be read-only (SELECT only); no INSERT, UPDATE,
  DELETE, or DDL MUST be issued at runtime.

## UI/UX Constraints

- Layouts MUST be verified at a minimum of three breakpoints:
  mobile (≤ 640px), tablet (641px–1024px), desktop (≥ 1025px).
- System-preference-based dark/light mode detection (via
  `prefers-color-scheme`) MUST be supported; an explicit toggle is
  encouraged but not mandated.
- Animations and transitions MUST target 60 fps; JS-driven pixel
  manipulation for motion is discouraged — prefer CSS transitions or
  framework-native motion primitives.
- All interactive elements (search inputs, filter controls, job cards,
  pagination) MUST have clearly visible focus and hover states to meet
  basic accessibility expectations.
- The application MUST NOT open any new browser windows or tabs as part
  of a user interaction workflow.

## Governance

This constitution supersedes all other project guidelines, coding
standards, and ad-hoc decisions. Amendments require:

1. A clearly stated rationale tied to a project need.
2. A version bump following semantic versioning:
   - MAJOR: removal or redefinition of a NON-NEGOTIABLE principle.
   - MINOR: new principle or section added.
   - PATCH: wording clarifications, typo fixes, non-semantic refinements.
3. Propagation review of all dependent templates and documentation.

All implementation tasks and pull requests MUST be verified against
these principles before merging. The `speckit.constitution` command is
the authoritative mechanism for all amendments.

**Version**: 1.0.0 | **Ratified**: 2026-04-15 | **Last Amended**: 2026-04-15
