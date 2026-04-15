# Feature Specification: Job Opportunities Dashboard

**Feature Branch**: `001-job-opportunities-dashboard`
**Created**: 2026-04-15
**Status**: Draft
**Input**: User description: "Read-only job opportunities dashboard with landing page, metrics, job cards grid, detail view, collapsible left navigation, and top header. Strictly follows provided mockup."

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Browse Job Opportunities on Landing Page (Priority: P1)

A job seeker or recruiter arrives at the dashboard and immediately sees a summary of all available job opportunities organized in a card grid. They can visually scan for opportunities by reviewing job titles, statuses, roles, required skills, and benefits at a glance, without needing to open any individual record.

**Why this priority**: The landing page is the entry point of the application and delivers the core value proposition — surfacing job opportunities at a glance. Every other feature depends on this view being functional.

**Independent Test**: Open the dashboard URL; verify that the landing page renders 4 metric cards at the top and a grid of job opportunity cards (4 per row on desktop). Confirm that all card fields are visible and correctly formatted without navigating away.

**Acceptance Scenarios**:

1. **Given** the dashboard is loaded, **When** the landing page renders, **Then** exactly 4 summary metric cards are displayed at the top of the content area showing: Total Opportunities, Open Opportunities, Filled Opportunities, and Avg Time to Fill.
2. **Given** job records exist in the data source, **When** the landing page renders, **Then** job cards are displayed in a 4-column grid on desktop viewports (≥ 1025px).
3. **Given** a job card is rendered, **When** a user views it, **Then** the card displays: Job Title, Status badge (color-coded), Role, Description (maximum 500 characters, truncated with ellipsis if longer), Required Skills (as tags or chips), Benefits (as icons with accessible labels), and Posted Date (in relative time format such as "2 days ago").
4. **Given** a job has Status "Open", **When** the status badge renders, **Then** it uses a green color scheme distinct from all other statuses.
5. **Given** a job has Status "Filled", **When** the status badge renders, **Then** it uses a blue color scheme distinct from all other statuses.
6. **Given** a job has Status "Closed", **When** the status badge renders, **Then** it uses a grey/red color scheme distinct from all other statuses.
7. **Given** a job has Status "On Hold", **When** the status badge renders, **Then** it uses an amber/orange color scheme distinct from all other statuses.
8. **Given** the landing page is viewed on a tablet viewport (641px–1024px), **When** the page renders, **Then** the card grid reflows to 2 columns.
9. **Given** the landing page is viewed on a mobile viewport (≤ 640px), **When** the page renders, **Then** the card grid reflows to a single column.
10. **Given** a job description exceeds 500 characters, **When** the card renders, **Then** the description is truncated at 500 characters and visually indicates continuation (e.g., trailing ellipsis).

---

### User Story 2 — View Full Job Details (Priority: P2)

A user who finds an interesting job card on the landing page selects it to view the complete record, including salary range, company name, location, metadata (Last Updated, Version, Job ID), and all fields visible on the card.

**Why this priority**: The detail view is the primary action flow on the dashboard and unlocks information that is intentionally hidden from the card summary (salary, company, location). It is the single most-used navigation path after the landing page.

**Independent Test**: Click any job card on the landing page; verify that the browser navigates to a dedicated detail page (not a modal or overlay) showing all card fields plus Salary, Company Name, Location, Last Updated, Version, and Job ID. Confirm the back navigation returns the user to the landing page.

**Acceptance Scenarios**:

1. **Given** a job card is displayed on the landing page, **When** the user clicks or activates the card, **Then** the application navigates to a dedicated detail page for that job without opening a modal, popup, drawer, or overlay.
2. **Given** the detail page is shown, **When** a user views it, **Then** all fields visible on the landing card are also visible on the detail page: Job Title, Status (with color), Role, Description (full text, no truncation), Required Skills, Benefits (with icons), and Posted Date.
3. **Given** the detail page is shown, **When** a user views it, **Then** the following additional fields are also displayed: Salary (in abbreviated currency range format, e.g., "€50k–€75k"), Company Name, Location, Last Updated (relative time), Version, and Job ID.
4. **Given** the detail page is shown, **When** a user uses the browser back button or an in-page back/breadcrumb control, **Then** the user is returned to the landing page without data loss.
5. **Given** a salary range is defined (salary_min and salary_max), **When** the detail page renders, **Then** salary is displayed as an abbreviated range (e.g., "€50k–€75k"), never as a raw number or full word representation.
6. **Given** the detail page is viewed in dark mode, **When** the page renders, **Then** all fields are legible and the visual style is consistent with the dark mode theme.

---

### User Story 3 — Navigate Between Pages via Left Menu (Priority: P3)

A user can access all available pages of the application through a persistent left navigation menu. By default the menu is collapsed and shows only icons; the user can expand it to reveal labels alongside the icons.

**Why this priority**: Navigation infrastructure enables the dashboard to scale to multiple pages in the future and ensures users can orient themselves within the application. However, for an MVP with a single main view, it has lower priority than the core browsing and detail flows.

**Independent Test**: On any page, verify the left navigation bar is visible in a collapsed icon-only state by default. Activate the expand control; verify the menu widens to reveal text labels next to each icon. Verify that clicking a navigation icon routes to the corresponding page.

**Acceptance Scenarios**:

1. **Given** the application is first loaded, **When** any page renders, **Then** the left navigation menu is in a collapsed state showing only icons (no text labels visible).
2. **Given** the left menu is collapsed, **When** a user interacts with the expand control (e.g., a hamburger icon or chevron), **Then** the menu expands to show text labels alongside each icon.
3. **Given** the left menu is expanded, **When** a user interacts with the collapse control, **Then** the menu returns to its icon-only collapsed state.
4. **Given** the user is on the landing page, **When** they view the left menu, **Then** the landing/home icon item is highlighted as the active page.
5. **Given** the left menu is visible, **When** a user clicks a navigation icon or label, **Then** the application navigates to the corresponding page without a full browser reload.
6. **Given** a viewport of ≤ 640px, **When** the page renders, **Then** the left menu adapts responsively (e.g., collapses to a bottom tab bar or a toggle-hidden drawer anchored to the side).

---

### User Story 4 — Consistent Top Header Across All Pages (Priority: P3)

A user sees a persistent top header on every page of the application displaying the application name "AI Training Dashboard" and an accompanying logo, providing orientation and brand identity.

**Why this priority**: The header is a global shell component shared across all pages. It does not deliver standalone business value but is essential for visual completeness and navigation orientation.

**Independent Test**: Navigate to both the landing page and a job detail page; confirm that the top header is present on both pages with the application name "AI Training Dashboard" and a logo rendered correctly in both light and dark modes.

**Acceptance Scenarios**:

1. **Given** any page in the application is loaded, **When** the page renders, **Then** a top header is visible containing the text "AI Training Dashboard" and a logo image.
2. **Given** the application is in light mode, **When** the header renders, **Then** the logo and application name are legible against the light header background.
3. **Given** the application is in dark mode, **When** the header renders, **Then** the logo and application name are legible against the dark header background.
4. **Given** the header is displayed, **When** the user scrolls down a long page, **Then** the header remains fixed or sticky at the top of the viewport.

---

### Edge Cases

- What happens when no job opportunities are in the data source? The landing page MUST display the grid area with a meaningful empty state message rather than a blank or broken layout; metric cards MUST show zero values.
- What happens when a job description is exactly 500 characters? It MUST be displayed in full without truncation on the card (truncation applies only when the description exceeds 500 characters).
- What happens when a job record has no benefits listed? The benefits area on the card and detail page MUST display a neutral "No benefits listed" indicator rather than an empty gap.
- What happens when salary_min equals salary_max? The salary MUST still be displayed as a range: "€50k–€50k", preserving the standard format.
- What happens when the user navigates directly to a detail page URL for a non-existent job_id? The page MUST display a clear "job not found" message and provide a link back to the landing page.
- What happens when a new status value not covered by the four defined states (Open, Filled, Closed, On Hold) appears in data? The badge MUST fall back to a neutral grey color and display the raw status text.

---

## Requirements *(mandatory)*

### Functional Requirements

**Landing Page — Metrics**

- **FR-001**: The landing page MUST display exactly 4 metric summary cards in a horizontal row at the top of the content area: Total Opportunities, Open Opportunities, Filled Opportunities, and Avg Time to Fill.
- **FR-002**: Each metric card MUST display a label, a prominent numeric value, and a contextual icon or visual indicator.
- **FR-003**: Metric values MUST be derived from the current state of the job data source at the time of page load.
- **FR-004**: "Avg Time to Fill" MUST be expressed in whole days (e.g., "14 days").

**Landing Page — Job Card Grid**

- **FR-005**: The landing page MUST present job opportunities as cards in a 4-column grid on desktop viewports (≥ 1025px), 2 columns on tablet (641px–1024px), and 1 column on mobile (≤ 640px).
- **FR-006**: Each job card MUST display the following fields: Job Title, Status badge, Role, Description, Required Skills, Benefits, and Posted Date.
- **FR-007**: Job descriptions MUST be truncated to a maximum of 500 characters on the card, with a trailing ellipsis indicating truncation when the original description exceeds this limit.
- **FR-008**: The Status badge MUST use distinct, fixed colors per status value:
  - Open → green
  - Filled → blue
  - Closed → grey (or red)
  - On Hold → amber/orange
- **FR-009**: Required Skills MUST be displayed as individual visual chips or tags, each showing the skill name (e.g., "React", "Java", "CSS", "HTML").
- **FR-010**: Benefits MUST be displayed as icons; each supported benefit type MUST have a dedicated icon. Minimum supported benefit types and their icons:
  - Health Insurance Coverage → medical/heart icon
  - Education Assistance → graduation cap icon
  - Flexible Work Hours → clock icon
  - Remote Work → home/building icon
  - Paid Time Off → calendar icon
  - Retirement Plan → savings/bank icon
  - Each icon MUST have an accessible tooltip or aria-label matching the benefit name.
- **FR-011**: Posted Date MUST be displayed in relative human-readable time format (e.g., "2 days ago", "3 hours ago").

**Detail Page**

- **FR-012**: Clicking or activating a job card on the landing page MUST navigate the user to a dedicated detail page rendered as a full page route (not a modal, drawer, or overlay).
- **FR-013**: The detail page MUST display all fields from the job card (FR-006) plus: Salary, Company Name, Location, Last Updated, and Job ID, and Version.
- **FR-014**: On the detail page, Description MUST be displayed in full without truncation.
- **FR-015**: Salary MUST be formatted as an abbreviated currency range: `€{n}k–€{m}k` (e.g., "€50k–€75k"). Raw numeric values are prohibited.
- **FR-016**: Last Updated MUST be displayed in relative time format, consistent with Posted Date formatting.
- **FR-017**: The detail page MUST provide a navigation control (back button or breadcrumb) allowing the user to return to the landing page.
- **FR-018**: The URL of the detail page MUST be shareable and directly linkable (deep-linkable by job_id).

**Navigation — Left Menu**

- **FR-019**: A left navigation menu MUST be present and persistent across all pages.
- **FR-020**: The left menu MUST be collapsed by default, displaying only icons (no text labels) without any user action required.
- **FR-021**: The left menu MUST support an expand interaction that reveals text labels alongside icons.
- **FR-022**: The active/current page MUST be visually highlighted in the left menu.
- **FR-023**: Left menu expand/collapse state transitions MUST be animated smoothly (CSS transition, not instant jump).

**Navigation — Top Header**

- **FR-024**: A top header MUST be present and persistent across all pages.
- **FR-025**: The top header MUST display the application name "AI Training Dashboard" as styled text.
- **FR-026**: The top header MUST display a logo image alongside or preceding the application name.
- **FR-027**: The top header MUST remain fixed or sticky at the top of the viewport during scrolling.

**Visual & Accessibility**

- **FR-028**: The entire application MUST be visually consistent with the approved mockup design; all colors, typography, spacing, and layout proportions MUST match the mockup exactly.
- **FR-029**: The application MUST support both light mode and dark mode, detected from system preference (`prefers-color-scheme`); an explicit theme toggle is encouraged.
- **FR-030**: All interactive elements (cards, navigation items, icons) MUST have clearly visible hover and focus states.
- **FR-031**: All icon-only elements (benefit icons, navigation icons) MUST have accessible labels (aria-label or title attribute) for screen reader compatibility.
- **FR-032**: Color alone MUST NOT be the sole differentiator for status values; a secondary indicator (text label within the badge) MUST also be present.

**Data & Read-Only Constraints**

- **FR-033**: The application MUST be strictly read-only; no user action MUST result in creation, mutation, or deletion of any job record.
- **FR-034**: All database queries MUST be read-only SELECT operations; no INSERT, UPDATE, DELETE, or DDL statements MUST be executed at runtime.
- **FR-035**: All database field names MUST use snake_case convention (e.g., `job_title`, `company_name`, `salary_min`, `salary_max`, `posted_at`, `updated_at`).

---

### Key Entities

- **Job Opportunity**: Represents a single job posting. Key attributes: `job_id` (unique identifier), `job_title`, `company_name`, `role`, `description` (up to 500 chars displayed on card), `status` (Open | Filled | Closed | On Hold), `salary_min` (integer, currency units), `salary_max` (integer, currency units), `location`, `required_skills` (list of strings), `benefits` (list of benefit type identifiers), `posted_at` (timestamp), `updated_at` (timestamp), `version` (integer or string).
- **Metric Summary** (derived, not stored): A computed view over Job Opportunity records. Attributes: `total_opportunities` (count of all records), `open_opportunities` (count where status = Open), `filled_opportunities` (count where status = Filled), `avg_time_to_fill_days` (average number of days between `posted_at` and `updated_at` for Filled records).
- **Benefit Type** (enumerated): Represents a supported employee benefit category. Attributes: `benefit_id`, `label` (display name), `icon` (icon identifier). Minimum set: Health Insurance Coverage, Education Assistance, Flexible Work Hours, Remote Work, Paid Time Off, Retirement Plan.
- **Status** (enumerated): Represents the lifecycle state of a job posting. Values: Open, Filled, Closed, On Hold. Each value maps to a fixed color token.
- **Navigation Item**: Represents an entry in the left sidebar menu. Attributes: `page_id`, `label`, `icon`, `route` (deep-link path).

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can identify all distinct job opportunities from the landing page card grid within 30 seconds of page load under normal network conditions.
- **SC-002**: The landing page and all 4 metric cards are fully rendered and populated within 3 seconds of initial navigation under standard broadband conditions.
- **SC-003**: A user can navigate from the landing page to the full detail view of any job and return to the landing page in 2 interactions or fewer.
- **SC-004**: Job cards are displayed in a 4-column layout on desktop viewports, and the layout correctly reflows to 2 columns on tablet and 1 column on mobile with no overlapping or broken elements.
- **SC-005**: All 4 job status values (Open, Filled, Closed, On Hold) are visually distinguishable from one another without relying solely on color — verified by toggling to a high-contrast or greyscale display mode.
- **SC-006**: 100% of visual elements — colors, typography, spacing, icons, component proportions — match the approved mockup design as validated by a side-by-side review.
- **SC-007**: Every icon-only element (benefit icons, left menu navigation icons) is accessible to screen readers, confirmed by automated accessibility tooling reporting zero missing accessible-label violations.
- **SC-008**: The application renders correctly in both light mode and dark mode, with no unstyled, broken, or illegible elements in either theme.
- **SC-009**: No user interaction on the dashboard triggers a write operation to the data source, verified by inspecting all outgoing requests during a full interaction session.
- **SC-010**: Described salary values are always displayed in the abbreviated currency range format and never as raw numbers, validated across all job records including edge cases (equal min/max, zero values).

---

## Assumptions

- The application name "AI Training Dashboard" is the intentional and final name as specified by the stakeholder, even though the content is job opportunities; no rename is required.
- The provided visual mockup (referenced in the feature description as a pasted image) is the authoritative and final design reference. All visual decisions not explicitly stated in this specification MUST defer to the mockup. The mockup takes precedence over any general UI convention where a conflict exists.
- The data source (database or API) for job records is pre-existing and pre-populated; this specification covers only the read-only presentation layer.
- Currency for salary values is Euro (€) as the default; no multi-currency support is required.
- The initial release targets web browsers (desktop and mobile); native mobile applications are out of scope.
- The number of pages accessible from the left navigation menu corresponds to the routes defined during implementation; this specification defines the navigation shell behavior, not the full page inventory.
- No authentication, authorization, or user account system is required or permitted (Read-Only Integrity principle, Constitution §I).
- No server-side pagination is mandated by this specification; client-side rendering of all results is acceptable for initial implementation, subject to data volume constraints addressed during planning.
- "Avg Time to Fill" is calculated from Filled-status jobs only, measuring the elapsed time between `posted_at` and `updated_at` (last status change), averaged across all Filled records.
- The application logo asset will be provided separately by the design team; a placeholder MUST be used during development until the final asset is delivered.
- Benefits are a fixed enumerated set for v1; free-form benefit entries are out of scope.
- The version field on a job record is a display-only metadata value; it is not used for optimistic locking or concurrency control in this read-only surface.
