# FactWise — People Dashboard

A production-grade employee management dashboard built with React + AG Grid (client-side rendering).

## Tech Stack
- **React 18** — UI framework
- **AG Grid Community v31** — Client-side data grid
- **Lucide React** — Icon library
- **Google Fonts** — Inter + DM Mono

## Features
- AG Grid with sorting, filtering (column-level + floating filters), pagination
- Quick global search across all fields
- Department filter pills (client-side)
- Stat cards: headcount, avg performance, avg salary, total projects
- Department breakdown bar chart
- CSV export via AG Grid API
- Custom cell renderers: avatar initials, rating bars, skill tags, status pills
- Dark, professional aesthetic

## Setup

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
```

## Folder Structure

```
src/
├── components/
│   ├── columnDefs.jsx     # AG Grid column definitions + cell renderers
│   ├── DepartmentBar.jsx  # Department breakdown chart
│   ├── EmployeeGrid.jsx   # AG Grid wrapper component
│   └── StatCard.jsx       # KPI stat card
├── data/
│   └── employees.js       # 20-row sample dataset
├── hooks/
│   └── useEmployeeStats.js # Derived stats from filtered data
├── styles/
│   └── globals.css        # Global styles + AG Grid overrides
├── utils/
│   └── formatters.js      # Currency, date, color helpers
├── App.jsx                # Root layout, state, toolbar
└── index.js               # React entry point
```
