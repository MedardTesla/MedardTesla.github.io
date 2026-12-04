# Yendouboan MINLEKIB's Portfolio Website

Welcome to Yendouboan MINLEKIB's portfolio website — live at https://medardtesla.github.io/ — — styled as a database IDE (think DBeaver/pgAdmin/VS Code) to match the data engineering aesthetic.

## Quickstart

To run this website locally:

1. **Clone the repository and navigate to the project folder**
   ```bash
   git clone https://github.com/MedardTesla/MedardTesla.github.io.git
   cd MedardTesla.github.io
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The website will automatically open in your browser at `http://localhost:3000` with hot reload enabled.

## Design

The site uses a **database IDE aesthetic** — sections are SQL "files", navigation is a database explorer tree, and the color scheme is a dark palette with sage-green accents and syntax-highlighted elements.

- **Sidebar** — database explorer tree with `.sql` file names for each section
- **Tab bar** — open tabs per section, active tab follows scroll
- **Status bar** — shows `minlekib_db · Connected · Live` at the bottom
- **Hero** — SQL query block with syntax highlighting and blinking cursor
- **Dark & light themes** — CSS color variables throughout, with a sun/moon toggle (follows the system preference by default)

## Features

### Design & UX
- Database IDE aesthetic inspired by DBeaver/pgAdmin/VS Code
- Dark palette with sage-green primary (`#23bb7d`) and syntax-colored accents
- Sidebar explorer with collapsible tree items, active state tracking
- Tab bar with `.sql` filenames that syncs with scroll position
- SQL query block in hero with blinking cursor animation
- Smooth scroll within the IDE content pane (no page scroll)
- Status bar footer with connection info

### Responsive & Accessible
- Sidebar collapses to hamburger overlay on mobile (< 1024px)
- Semantic HTML with ARIA attributes
- Keyboard navigation (Alt+1–9 for section jumps, Escape to close sidebar)
- English / French switch (EN/FR button; remembers the choice, follows the browser language, or force it with `?lang=fr`)
- JetBrains Mono used throughout for monospace elements

## Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Modern CSS with Custom Properties, Grid, Flexbox
- **Fonts**: Inter (body), JetBrains Mono (UI/code elements)
- **Icons**: Inline SVG
- **Animations**: CSS keyframes (cursor blink, fade-in), Intersection Observer API

## License

MIT License — feel free to use and modify for your own portfolio.

---

Built with ❤️ for the data science community
