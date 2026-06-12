# Job Listing App

A beginner React + Vite project to practice the core React 20%:

- components
- JSX
- props
- `useState`
- `useEffect`
- `fetch`
- client-side routing with React Router DOM

This project is intentionally small and focused on shipping a real UI rather than adding advanced architecture.

## Features

- Fetch jobs from a remote API
- Show job cards with title, company, location
- Loading state while fetching
- Error state if fetch fails
- Empty state when no jobs are available
- Search filter for jobs by title, company, location, category, qualification
- Click job → show job detail page
- Back button on the detail page
- Detail page uses route state + URL fallback

## How to run

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Project structure

```text
src/
  App.jsx                # top-level app shell, renders JobList
  main.jsx               # React root and router setup
  components/
    JobList.jsx          # fetches jobs + manages loading/error/search state
    JobGrid.jsx          # renders grid of job cards
    JobCard.jsx          # renders the selected job detail page
    TawilwindSpinner.jsx # simple loading indicator
  services/
    jobService.js       # fetch logic separated from UI
```

## Component responsibilities

- `App.jsx`
  - renders the page wrapper and `JobList`

- `main.jsx`
  - sets up `BrowserRouter`
  - defines routes: `/` and `/jobs/:jobId`

- `JobList.jsx`
  - fetches jobs once with `useEffect`
  - tracks `jobs`, `loading`, `error`, and `query`
  - filters jobs locally
  - renders `JobGrid` or an error/loading/empty message

- `JobGrid.jsx`
  - receives `jobs` and renders each card
  - passes the selected job into route state for faster detail rendering

- `JobCard.jsx`
  - reads `jobId` from URL with `useParams`
  - reads route state from `useLocation`
  - uses `passedJob` if available
  - falls back to loading the job by id if the user refreshes on the detail URL
  - displays job fields and qualification list
  - includes a `Back` button with `useNavigate`

- `jobService.js`
  - contains the network request logic
  - returns all jobs or finds a job by `id`
  - handles fetch failure and abort signals

## What to learn from this project

- `useEffect` with `[]` dependency loads data once on mount
- `useState` stores UI state and drives rendering
- separate data fetching from presentation makes code easier to read
- route state plus URL params is a resilient pattern for detail pages
- handle loading, error, and empty cases from day one
- keep prop names explicit (`jobs`, `job`, `query`)

## Final review notes

### Good

- clear separation between list and detail view
- good error/loading/empty state coverage
- `Back` button on detail page
- search filter works and is user-facing
- `fetch` logic is isolated

### Improvements for the future

- move card markup into a dedicated `JobCard` component used by `JobGrid`
- add real API request caching or local mock data for unreliable endpoints
- add tests for rendering states and search filtering
- add pagination or load-more behavior for larger lists

## What a senior engineer would do after finishing

1. **Self review**\n - check that the component hierarchy is sensible
   - remove duplication and clearly name props
   - confirm state is owned by the right component

2. **Test in browser**
   - verify loading / error / empty / detail states
   - test refresh on `jobs/:jobId`
   - test search and back navigation

3. **Document and commit**
   - write a short README summarizing app behavior
   - include install and run instructions
   - save a final git commit with a meaningful message

4. **Add small polish**
   - fix any visual or accessibility issues
   - make the detail page more readable
   - add keyboard focus styles if needed

5. **Plan next steps**
   - identify one small improvement, like search debounce, better empty messaging, or mock fallback data
   - keep the feature scope narrow and deliver incrementally

## Suggested next step for you

- keep this repo as your “React refresh” practice project
- use it to practice one feature at a time
- after this, build another small app with a different UI pattern (form, tabs, card detail, etc.)
