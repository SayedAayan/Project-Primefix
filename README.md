# PrimeFix Solutions Limited – Website

A luxury, light-white, fully responsive React website for PrimeFix Solutions Limited.

## Project Structure (MVC Pattern)

```
primefix-website/
├── public/
│   └── index.html
└── src/
    ├── data/
    │   └── companyData.js          ← Model: all company/project/service data
    ├── components/
    │   ├── Navbar.jsx / Navbar.css ← Reusable navbar with mobile menu
    │   └── Footer.jsx / Footer.css ← Reusable footer
    ├── pages/                      ← Views (Controller + View combined)
    │   ├── HomePage.jsx / .css
    │   ├── AboutPage.jsx / .css
    │   ├── ServicesPage.jsx / .css
    │   ├── ProjectsPage.jsx / .css
    │   └── ContactPage.jsx / .css
    ├── styles/
    │   └── global.css              ← Global design tokens & utilities
    ├── App.js                      ← Router & layout wrapper
    └── index.js                    ← Entry point
```

## Pages

| Page     | Path       | Description                                      |
|----------|------------|--------------------------------------------------|
| Home     | `/`        | Hero, stats, services overview, featured projects, CTA |
| About    | `/about`   | Mission, stats, why us, team, standards          |
| Services | `/services`| Interactive explorer + all services + maintenance types |
| Projects | `/projects`| Filterable portfolio (grid/list view)            |
| Contact  | `/contact` | Contact info + enquiry form                      |

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Design System

- **Font**: Cormorant Garamond (display) + DM Sans (body)
- **Colors**: White / Off-white / Gold (#b8965a) / Charcoal (#1a1a1a)
- **Theme**: Luxury minimal – refined, premium, light
- **Responsive**: Mobile-first, breakpoints at 480px / 768px / 900px / 1024px / 1100px

## Customisation

Update `src/data/companyData.js` to change:
- Company details (name, phone, email, address)
- Services list
- Projects portfolio
- Team members
- Why choose us points

No other files need to be changed for content updates.
