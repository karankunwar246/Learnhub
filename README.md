# LearnHub – A Course Discovery and Progress Tracking Web App

ICT930 Advanced Web Application Development – Assignment 2 (Team of 2, approved by lecturer)

**Live demo:** https://learnhub-drab-one.vercel.app

## Project overview

LearnHub is a frontend web application where learners can browse courses, search and filter them, enrol, and track their progress on a personal dashboard.

## Technology stack

- React 18 (functional components and hooks)
- React Router 6 (client-side routing)
- Context API (shared enrolment state)
- Vite (build tool)
- Plain CSS with design tokens (CSS variables)
- Mock JSON data loaded asynchronously (`public/data/courses.json`)
- Deployed on Vercel

## Installation

```bash
git clone <your-repo-url>
cd learnhub
npm install
npm run dev
```

Then open http://localhost:5173

To build for production: `npm run build`

## Key features

- Multi-page navigation with a responsive mobile menu
- Asynchronous data loading with loading and error states
- Search and filters on the Courses page
- Enrolment with a confirmation modal
- Dashboard with progress tracking (saved in localStorage)
- Profile form with validation
- Accessibility: skip link, semantic HTML, ARIA labels, visible keyboard focus

## Folder structure

```
src/
  components/
    layout/    # Navbar, Footer, Layout (page shell)
    ui/        # Reusable UI: Loader, ErrorMessage, Button, Modal, ProgressBar…
    features/  # Feature components: CourseCard, CourseFilters…
  context/     # EnrolmentContext, AuthContext (shared state)
  hooks/       # useCourses (async data loading)
  pages/       # One component per route
  styles/      # global.css
```

## Design decisions

- **React + Vite:** fast dev server and simple build, with functional components and hooks.
- **Context API instead of Redux:** the only shared state is enrolments and progress, so Context is simpler and avoids an extra library.
- **Custom `useCourses` hook:** keeps data fetching, loading and error handling in one place, with a cache so data is fetched only once.
- **Layout / UI / feature folders:** clear separation of concerns, so components are easy to find and reuse.
- **Performance:** `useMemo` for filtering and summaries, `React.memo` on `CourseCard`, and a memoised Context value to avoid unnecessary re-renders.
- **Accessibility:** semantic HTML, labelled inputs, ARIA on the modal, progress bars and form errors, keyboard-friendly modal (Escape to close), skip link and visible focus.
- **CSS variables:** one place to control colours and spacing, so the visual language stays consistent.

## Team

| Member | Main responsibilities |
|---|---|
| Karan Kunwar | Setup, routing, layout, Courses search/filters, Dashboard, deployment |
| Ezra Murangiri | Mock data, UI components, Course Details/enrol, Profile form, screenshots |
