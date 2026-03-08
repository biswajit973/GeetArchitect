# How to Run — Geet Agarwal Architects

## Prerequisites

- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/biswajit973/GeetArchitect.git
cd GeetArchitect

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The site will be live at **http://localhost:5173/** (or the next available port).

## Build for Production

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| GSAP | 3.12 | Scroll & entrance animations |
| React Router | 6 | Client-side routing |
| Lucide React | — | Icon library |

## Project Structure

```
src/
├── components/     # Reusable UI components (Navbar, Hero, Footer, etc.)
├── pages/          # Route-level page components
├── utils/          # Utility functions (sounds, helpers)
├── App.jsx         # Root component with routing
├── main.jsx        # Entry point
└── index.css       # Global styles + Tailwind directives
```

## Available Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/portfolio` | Portfolio Gallery |
| `/services` | Services Overview |
| `/founder` | Founder Bio |
| `/about` | About Us |
| `/career` | Careers |
