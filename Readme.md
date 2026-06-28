# TaskFlow — Responsive Task Manager

A multi-page, responsive task management interface built with plain HTML5, CSS3, and vanilla JavaScript — no frameworks. Built as Project 1 (Responsive Frontend Interface) for the DecodeLabs Full Stack Development Internship.

**Live pages:** Dashboard · Add Task · My Tasks

## Overview

TaskFlow lets you track daily tasks across three dedicated pages instead of cramming everything onto one screen:

- **Dashboard** (`index.html`) — an at-a-glance view of progress: a completion ring, metric tiles (total / active / completed / high-priority), a priority breakdown chart, and a preview of your most recent tasks.
- **Add Task** (`add-task.html`) — a focused form for creating a new task with a title, priority level, and optional notes.
- **My Tasks** (`tasks.html`) — the full task list with All / Active / Done filters, plus complete and delete actions.

Tasks are stored in the browser's `localStorage`, so your list persists across page reloads and across all three pages.

## Features

- Fully responsive: single column on mobile, expands to tablet (768px) and desktop (1024px) layouts
- Mobile-first CSS using `clamp()` for fluid type and spacing
- CSS Grid for page-level layout, Flexbox for components (nav bar, task cards, form rows)
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`) for accessibility and SEO
- Keyboard-accessible: visible focus states, skip-to-content link, ARIA labels on all interactive controls
- Respects `prefers-reduced-motion`
- No build step, no dependencies — open `index.html` directly or host as static files

## Tech Stack

| Layer       | Tool                          |
|-------------|-------------------------------|
| Structure   | HTML5 (semantic elements)     |
| Styling     | CSS3 (Grid, Flexbox, custom properties) |
| Behavior    | Vanilla JavaScript (ES6+)     |
| Storage     | Browser `localStorage`        |
| Fonts       | Montserrat (headings), Open Sans (body) |

## Design

Color palette and typography follow a warm, grounded 2025 aesthetic:

- **Mocha Mousse** `#A5856F` — primary actions, stability
- **Ethereal Blue** `#A0D4E0` — accents, trust
- **Moonlit Grey** `#F2F0EA` — background, refinement

## Project Structure

```
taskflow/
├── index.html        # Dashboard
├── add-task.html      # Add Task form
├── tasks.html         # My Tasks (list + filters)
├── styles.css         # Shared stylesheet
├── app.js             # Shared state (TaskStore) + nav behavior
└── README.md
```

## Running Locally

No build tools required.

```bash
git clone https://github.com/Ayesha-Nasim/Ayesha-Nasim-portfolio.git
cd Ayesha-Nasim-portfolio/taskflow
```

Then open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8000
```

and visit `http://localhost:8000`.

## Author

**Ayesha Naseem** — Software Engineering student, FAST-NUCES Faisalabad
[GitHub](https://github.com/Ayesha-Nasim) · [LinkedIn](https://linkedin.com/in/ayesha-naseem-061b35344)