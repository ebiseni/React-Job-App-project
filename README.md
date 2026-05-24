# Explore Tech Jobs - Advanced Job Listing Application

A modern, highly responsive Job Listing Board engineered with **React 18**, **TypeScript**, and **CSS Grid**. This application provides an interactive portal for tech vacancies, demonstrating key frontend development practices including component isolation, strict type safety, state management, and declarative conditional rendering.

---

## Architectural Overview & Data Flow

The application follows a unidirectional data flow pattern where state is maintained at the root level and passed down to presentation layers via read-only props.

### 1. Component Hierarchy

- **`App.tsx` (State Orchestrator):** Manages the global state (`hasCheckedMore`) which controls whether the active listings or the empty fallback state should be rendered.
- └── **`JobList.tsx` (Collection Wrapper):** Receives an array of jobs. It handles collection-level conditional rendering (checking if data length is zero).
  └── **`JobCard.tsx` (Isolated UI Unit):** Represents an individual vacancy card. It maintains its own local UI state (`showDetails`) to cleanly toggle localized information without re-rendering sibling cards.

### 2. Prop Typing & Data Contracts

Strict TypeScript interfaces are enforced across all boundaries to prevent runtime crashes and ensure compile-time validation:

- **`Job` Object Structure:** Defines explicit structural constraints for properties (`id`, `title`, `company`, `location`, `salary`).
- **`JobListProps`:** Enforces that the incoming collection is a valid array adhering strictly to the `Job` type definition.
- **`JobCardProps`:** Enforces that a single data object matches the uppercase `Job` type layout before rendering.

---

## Detailed Core Features

### 🖥️ Two-Column CSS Grid Layout

Unlike traditional single-column layouts, the vacancies are distributed across a responsive, 2-column dashboard layout (`grid-template-columns: 1fr 1fr`). This optimizes horizontal space on widescreen displays and provides a polished, balanced layout.

### Conditional Empty-State Simulation

Instead of implementing a hard destructive action, the portal utilizes a creative production-ready flow:

- Clicking **"Check More Jobs"** simulates querying a secondary server/database interface.
- Because no extra vacancies match the criteria, the root state dynamically passes an empty array (`[]`) to the `JobList` component.
- The `JobList` detects the `length === 0` constraint and instantly intercepts the rendering tree to output the mandatory fallback alert: `"No jobs available at the moment."`
- The control button switches to a **"Back to Available Jobs"** action, allowing users to restore the data baseline seamlessly.

### Localized Panel Toggling

Inside each `JobCard`, an internal `showDetails` boolean state variable evaluates whether to short-circuit the details JSX pane (`showDetails && (...)`). This isolates component behaviors, ensuring that clicking details on one card leaves all other mapped cards completely unaffected.
