# Eventify

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

A modern event management platform built with Next.js, TypeScript, and Tailwind CSS. Discover events, browse by category, view event details, and select tickets -- all in a responsive, beautifully designed interface.

## Features

- **Landing Page** -- Hero section, featured events carousel, category grid, platform stats
- **Event Browsing** -- Grid and calendar view toggle, real-time search, multi-filter support
- **Category Filtering** -- Filter by Tech, Music, Business, Sports, Art, Food
- **Date & Price Filters** -- Filter by date range (today, this week, this month) and price range
- **Calendar View** -- Monthly calendar grid with event dots and clickable entries
- **Event Details** -- Full event page with banner, venue info, description, speakers, and attendance bar
- **Ticket Selection** -- Interactive ticket selector with quantity controls, price calculation, and availability tracking
- **Speaker Profiles** -- Speaker cards with avatar, title, bio, and social links
- **Responsive Design** -- Fully responsive across mobile, tablet, and desktop
- **12 Mock Events** -- Rich sample data spanning all 6 categories with realistic details

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript 5.7](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS 3.4](https://tailwindcss.com/) | Utility-first styling |
| [date-fns](https://date-fns.org/) | Date manipulation and formatting |
| [React 19](https://react.dev/) | UI library |

## Project Structure

```
src/
├── app/
│   ├── events/
│   │   ├── [id]/
│   │   │   └── page.tsx        # Event detail page
│   │   └── page.tsx            # Events listing (grid + calendar)
│   ├── globals.css             # Global styles + Tailwind
│   ├── layout.tsx              # Root layout with Header/Footer
│   └── page.tsx                # Landing page
├── components/
│   ├── CalendarView.tsx        # Monthly calendar grid
│   ├── CategoryFilter.tsx      # Category pill buttons
│   ├── EventCard.tsx           # Event card component
│   ├── EventGrid.tsx           # Responsive grid of EventCards
│   ├── Footer.tsx              # Site footer
│   ├── Header.tsx              # Navigation header
│   ├── SpeakerCard.tsx         # Speaker profile card
│   └── TicketSelector.tsx      # Ticket type selector with qty
├── hooks/
│   └── useEvents.ts            # Event filtering + calendar logic
└── lib/
    ├── events.ts               # 12 mock events with full data
    ├── types.ts                # TypeScript interfaces
    └── utils.ts                # Helper functions
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/eventify.git
cd eventify

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|---|---|
| `/` | Landing page with hero, featured events, categories, stats |
| `/events` | Browse all events with filters, search, grid/calendar toggle |
| `/events/[id]` | Event detail with tickets, speakers, venue info |

## License

MIT License. See [LICENSE](LICENSE) for details.

---

Built by [idirdev](https://github.com/idirdev)

---

## 🇫🇷 Français

Plateforme moderne de gestion d'événements construite avec Next.js, TypeScript et Tailwind CSS. Découvrez des événements, parcourez par catégorie, consultez les détails et sélectionnez vos billets.

### Fonctionnalités

- **Page d'accueil** — Section héro, carrousel d'événements vedettes, grille de catégories
- **Parcourir les événements** — Vue grille et calendrier, recherche en temps réel, filtres multiples
- **Filtrage par catégorie** — Technologie, Musique, Business, Sport, Art, Gastronomie
- **Vue Calendrier** — Grille mensuelle avec points d'événements et entrées cliquables
- **Détails de l'événement** — Page complète avec bannière, informations de lieu, description et intervenants
- **Sélection de billets** — Sélecteur interactif avec contrôles de quantité et calcul du prix
- **12 événements simulés** — Données riches couvrant les 6 catégories

### Démarrage rapide

```bash
npm install
npm run dev
```
