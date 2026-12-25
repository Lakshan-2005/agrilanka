# 🌱 AgriLanka — Agricultural Intelligence Platform

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![REST API](https://img.shields.io/badge/REST_API-Integrated-4C956C)
![Build](https://img.shields.io/badge/Build-Passing-success)

> Growing a smarter tomorrow through agricultural data.

AgriLanka is a modern agricultural information platform
that transforms official Sri Lankan agricultural data
into accessible, interactive and meaningful insights.

The platform integrates with the Department of Agriculture
Sri Lanka API to provide crop information, regional data,
agricultural seasons and analytical visualizations.

---

## 🌐 Live Website

Deployment pending.

---

## 📖 Project Overview

AgriLanka was developed as part of the CA II Agricultural
Information System assignment.

The primary objective is to demonstrate practical REST API
integration, responsive frontend development, data
visualization and user-centered interface design.

## ✨ Key Features

### Interactive Homepage

- Cinematic agricultural background
- Mouse-driven parallax effects
- Smooth animations
- Responsive navigation
- Modern agricultural visual identity

### Agricultural Dashboard

- Agricultural data overview
- Dynamic statistical cards
- Regional distribution charts
- Centralized navigation

### Crop Explorer

- Agricultural crop directory
- Real-time search
- Category and subcategory filtering
- Sorting functionality
- Detailed crop information
- Crop image fallback handling

### Regional Insights

- Provincial information
- District-level agricultural geography
- Province-based filtering
- Searchable and sortable district records

### Seasonal Planning

- Maha and Yala agricultural seasons
- Active season identification
- Seasonal information cards
- Agricultural calendar

### Analytics

- Crop category distribution
- Crop type analysis
- Regional distribution
- Agricultural season statistics
- Interactive charts

### Data Explorer

- Six agricultural datasets
- Search and sorting
- Pagination
- CSV export
- JSON export

### Additional Features

- Loading indicators
- User-friendly error handling
- Application settings
- Responsive dashboard sidebar
- Custom 404 page
- Route-based lazy loading
- Optimized WebP imagery
- Reduced-motion support in selected animations

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend framework |
| TypeScript | Type-safe development |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| Motion | Animations and interactive effects |
| Recharts | Data visualization |
| React Router | Application routing |
| Lucide React | Interface icons |
| REST API | Agricultural data integration |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Planned production hosting |

---

## 🔌 API Integration

AgriLanka integrates with the Department of Agriculture
Sri Lanka Cropix API.

### API Base URL

https://data.doa.gov.lk/cropix/api/v1

### Integrated Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /admin-divisions/provinces | Provincial information |
| GET | /admin-divisions/districts | District information |
| GET | /crop-details/crop-categories | Crop categories |
| GET | /crop-details/crop-sub-categories | Crop subcategories |
| GET | /crop-details/crops | Agricultural crops |
| GET | /crop-details/crops/filter | Individual crop details |
| GET | /geo-data/agriculture-seasons/all-seasons | Agricultural seasons |

### API Capabilities

- Asynchronous data fetching
- Response validation
- Paginated data retrieval
- Error handling
- Request cancellation in selected services
- URL encoding for crop identifiers
- Development proxy configuration
- Production proxy configuration

The application uses publicly accessible endpoints
that were tested during development without API credentials.

---

## 📊 Agricultural Datasets

The following record counts were observed during development.

| Dataset | Records |
|---------|--------:|
| Agricultural crops | 106 |
| Crop categories | 6 |
| Crop subcategories | 12 |
| Provinces | 9 |
| Districts | 25 |
| Agricultural seasons | 80 |
| **Total** | **238** |

Record counts may change as the official API is updated.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Application Pages]
    C --> D[Custom React Hooks]
    D --> E[API Services]
    E --> F[Same-Origin API Proxy]
    F --> G[Department of Agriculture API]
    G --> F
    F --> E
    E --> D
    D --> C
```

During local development, API requests are forwarded
through the Vite development proxy.

For production, Vercel rewrites are configured to forward
API requests to the official agricultural API.

Production proxy functionality must be verified after deployment.

---

## 📁 Project Structure

```text
agrilanka/
├── public/
│   ├── images/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vercel.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- Internet connection

### Installation

Clone the repository and open the project directory.

Install the dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development address is:

http://localhost:5173

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The preview command serves the production frontend locally.
The Vercel production proxy requires separate deployment testing.

### Code Quality

```bash
npm run lint
```

---

## ⚡ Performance Optimization

The application includes several performance improvements:

- Route-based code splitting
- Lazy-loaded application pages
- Optimized production bundles
- Removal of unused 3D graphics dependencies
- WebP image compression
- Responsive layouts

### Optimization Results

| Resource | Before | After | Reduction |
|----------|-------:|------:|----------:|
| Homepage JS chunk | 943.85 KB | 12.93 KB | 98.63% |
| Hero image | 4134.54 KB | 298.55 KB | 92.78% |

These measurements represent individual resources,
not the total website download size.

---

## 🎨 Design System

The visual identity is inspired by agriculture,
nature and sustainable development.

| Color | Hex |
|-------|-----|
| Forest Green | #123D2B |
| Leaf Green | #4C956C |
| Lime Green | #D9ED92 |
| Soft Cream | #F6F8F2 |
| Harvest Gold | #E7B75B |

The interface uses consistent typography, spacing,
rounded components and agricultural imagery.

---

## 📸 Screenshots

Application screenshots will be added after final testing.

---

## ⚠️ Limitations

- Live data availability depends on the external DOA API.
- Some crop records may contain incomplete information.
- Agricultural records may change over time.
- Production API connectivity requires deployment testing.
- Agricultural information should be verified with official
  sources before making practical farming decisions.

---

## 👨‍💻 Developer

**Lakshan**

CA II — Agricultural Information System

GitHub: https://github.com/Lakshan-2005

---

## 🙏 Acknowledgements

- Department of Agriculture, Sri Lanka
- Cropix Agricultural Data API
- React and TypeScript communities
- Vite
- Tailwind CSS
- Motion
- Recharts
- Lucide Icons

Official Department of Agriculture website:

https://doa.gov.lk/

Agricultural data remains subject to the terms and
conditions of its original provider.

---

<p align="center">
  <strong>AgriLanka</strong><br>
  Growing a smarter tomorrow 🌱
</p>