# ScienceHub - Project Guidelines

## Project Overview

ScienceHub is an educational platform designed to make science fun and accessible for everyone. The goal is to spark interest in science through interactive and engaging content.

### Core Content Types
- **Simulations** - Interactive physics, chemistry, biology simulations that bring scientific concepts to life
- **Minigames** - Educational games that make learning complex scientific ideas fun and memorable
- **Articles** - Bite-sized articles explaining fascinating scientific phenomena in simple, accessible language

## Tech Stack

### Frontend (`/frontend`)
- **Framework:** Angular (standalone components)
- **Styling:** SCSS with CSS custom properties for theming
- **Features:** Dark mode support, responsive design

### Backend (`/backend`)
- **Framework:** Spring Boot (Java)
- **Build Tool:** Maven

## Frontend Architecture

### Design System (`/frontend/src/styles.scss`)
The project uses CSS custom properties for a consistent design language:

#### Colors
- `--color-primary` / `--color-primary-dark` - Brand gradient colors
- `--color-bg-primary` / `--color-bg-secondary` - Background colors
- `--color-text-primary` / `--color-text-secondary` / `--color-text-muted` - Text colors
- `--color-border` / `--color-border-hover` - Border colors

#### Other Variables
- `--shadow-sm` / `--shadow-md` / `--shadow-primary` - Box shadows
- `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-full` - Border radius
- `--transition-fast` / `--transition-normal` - Transitions
- `--max-width` / `--header-height` - Layout constants

#### Dark Mode
Dark mode is implemented via `[data-theme="dark"]` on the `<html>` element. The `ThemeService` manages theme state and persists preference to localStorage.

### Reusable Components (`/frontend/src/app/components/`)

| Component | Purpose |
|-----------|---------|
| `hero` | Landing page hero section with floating cards |
| `page-header` | Page title with icon and subtitle |
| `card-grid` | Grid of cards for displaying items (simulations, games, articles) |
| `header` | Navigation header with theme toggle |
| `theme-toggle` | Dark/light mode toggle switch |

### Pages (`/frontend/src/app/pages/`)

| Page | Route | Description |
|------|-------|-------------|
| `home` | `/` | Landing page with hero and feature cards |
| `simulations` | `/simulations` | List of interactive simulations |
| `minigames` | `/minigames` | List of educational games |
| `articles` | `/articles` | List of science articles |

### Page Structure Pattern
For proper dark mode support, pages use a wrapper pattern:
```html
<div class="page-wrapper">  <!-- full-width, has background-color -->
  <section class="page-content">  <!-- max-width, centered -->
    <!-- content -->
  </section>
</div>
```

## Coding Conventions

### Angular
- Use standalone components (no NgModules)
- Use Angular's new control flow syntax (`@if`, `@for`)
- Use signals for reactive state management
- Lazy-load page components in routes

### SCSS
- Always use CSS variables for colors, shadows, radii, and transitions
- Add transitions for theme-sensitive properties
- Follow mobile-first responsive design

### File Naming
- Components: `component-name.ts`, `component-name.html`, `component-name.scss`
- Services: `service-name.service.ts`
- Use kebab-case for files and folders

## Future Development
- Individual simulation/minigame/article detail pages
- User accounts and progress tracking
- Backend API integration
- More interactive content
