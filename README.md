# Accredian Enterprise Page (Partial Clone)

A responsive partial clone of the Accredian Enterprise landing page built with Next.js (App Router).

## Live Project

- Vercel URL: Add after deployment
- GitHub Repo: Add after pushing

## Tech Stack

- Next.js 16 (App Router)
- React functional components + hooks
- Tailwind CSS
- Next.js API Route (`/api/leads`) for mock lead capture

## Features Delivered

- Multi-section landing page with smooth anchor navigation
- Sticky navigation + footer
- Reusable component structure (`Navbar`, `Footer`, `LeadForm`)
- Responsive layout for mobile and desktop
- Bonus: Lead capture form integrated with API route

## Project Structure

- `app/page.tsx` - Main landing page sections
- `components/navbar.tsx` - Top navigation component
- `components/footer.tsx` - Footer component
- `components/lead-form.tsx` - Client-side lead form with hooks
- `app/api/leads/route.ts` - Mock API endpoint for lead storage simulation

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run locally:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Approach Taken

- Broke the UI into reusable components for maintainability.
- Used semantic sections with IDs to enable smooth navigation.
- Focused on responsive spacing, typography, and clear visual hierarchy.
- Added a mock API flow to demonstrate frontend-backend integration.

## AI Usage Explanation

AI assistance was used for:

- Initial scaffolding workflow and section planning.
- Drafting base component structure and repeated UI patterns.
- Speeding up boilerplate for API route and README framing.

Manual improvements made:

- Refined content hierarchy and section composition.
- Customized styling, spacing, and responsive behavior.
- Reviewed and adjusted component boundaries for reusability.
- Validated and polished submission-readiness details.

## Improvements With More Time

- Add animation-on-scroll for section reveals.
- Add persistent backend/database for leads.
- Improve accessibility coverage (ARIA details + keyboard navigation audits).
- Add unit/component tests and E2E coverage.
- Match more sections and interactions from the reference site.

## Deployment (Vercel)

1. Push this project to GitHub.
2. Import repository in Vercel.
3. Deploy with default Next.js settings.
4. Add deployed URL to this README.
