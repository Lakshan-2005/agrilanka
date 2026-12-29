# AgriNova - Agricultural Intelligence Platform

<img src="public/brand/agrinova-logo.webp" alt="AgriNova logo" width="220" />

**Cultivating Intelligence. Growing Tomorrow.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![REST API](https://img.shields.io/badge/REST_API-Integrated-4C956C)
![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20SI%20%7C%20TA-4C956C)
![Build](https://img.shields.io/badge/Build-Passing-success)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)

> Growing a smarter tomorrow through agricultural data.

AgriNova is a modern agricultural information platform
that transforms official Sri Lankan agricultural data
into accessible, interactive and meaningful insights.

The platform integrates with the Department of Agriculture,
Sri Lanka, through the CROPIX REST API to provide crop
information, regional data, agricultural seasons and
analytical visualizations.

Developed as a CA II Agricultural Information System
academic project.

---

## Live Website & Video Demonstration

| Resource | Link |
|----------|------|
| Live Website | [Launch AgriNova](https://agrilanka-snowy.vercel.app) |
| Video Demonstration | [Watch on YouTube](https://youtu.be/ensYEAuDL3w) |
| Source Code | [GitHub Repository](https://github.com/Lakshan-2005/agrilanka) |

The previous project release is deployed on Vercel using its Hobby hosting plan. The links retain the existing repository and deployment names. Publish the updated AgriNova source and refresh the demo/screenshots before submitting this version.

[![AgriNova Demo](https://img.youtube.com/vi/ensYEAuDL3w/hqdefault.jpg)](https://youtu.be/ensYEAuDL3w)

---

## Key Features

### Interactive Homepage

- Premium agricultural visual identity
- Responsive navigation
- Interactive agricultural background
- Mouse-based parallax effects
- Smooth animations and transitions
- Multilingual navigation and content

### Agricultural Dashboard

- Agricultural overview
- Dynamic API-driven statistics
- Provincial and district information
- Interactive charts
- Quick navigation to agricultural datasets
- API loading and error states

### Crop Explorer

- Official agricultural crop records
- Crop category filtering
- Crop type filtering
- Search functionality
- Ascending and descending sorting
- Pagination
- Responsive crop cards
- Individual crop details

### Crop Details

- Scientific names
- Crop classifications
- Environmental requirements
- Optimum temperatures
- Rainfall information when available
- Soil requirements
- Cultivation information
- Harvesting information
- Pest information when available
- Official data availability indicators
- Missing data handling
- Image fallback handling

Only available official API information is displayed.

Missing agricultural information is not replaced
with invented values.

### Regional Information

- Provincial information
- District information
- Province-based filtering
- District search
- Sortable regional records
- Responsive data tables

### Agricultural Seasons

- Maha and Yala seasons
- Active agricultural seasons
- Upcoming and completed seasons
- Seasonal progress indicators
- Interactive annual calendar
- Season type filtering
- Year filtering
- Status filtering
- Search and pagination

### Agricultural Analytics

- Crop category distribution
- Crop type distribution
- Provincial district distribution
- Agricultural season distribution
- Annual season records
- Season status analysis
- Dataset coverage
- Crop data completeness analysis
- JSON analytics report export

### Data Explorer

- Six agricultural datasets
- Searchable records
- Sortable data tables
- Configurable pagination
- CSV export
- JSON export
- API endpoint information
- Copyable endpoint URLs

### Application Settings

- Language preferences
- Light, dark and system theme preferences
- Animation preferences
- Configurable table page size
- Browser localStorage persistence
- Reset display preferences

### Additional Features

- Responsive desktop and mobile layouts
- Custom 404 page
- Animated loading screens
- Route-based lazy loading
- Reduced-motion handling in selected components
- Friendly error messages
- Official agricultural data attribution

---

## Multilingual Support

AgriNova supports three interface languages.

| Language | Language Code |
|----------|---------------|
| English | en |
| Sinhala | si |
| Tamil | ta |

The multilingual implementation includes:

- Navigation bar
- Dashboard sidebar
- Homepage
- Dashboard
- Crop Explorer
- Crop Details
- Regions
- Agricultural Seasons
- Analytics
- Data Explorer
- Settings
- About page
- Footer
- Loading screens
- Error pages
- Search and filtering controls
- Chart labels
- Table headings
- Pagination controls

Language preferences are stored in browser localStorage.

The selected language is retained when the application
is refreshed.

### Translation Architecture

- SettingsContext
- SettingsProvider
- useSettings hook
- useTranslation hook
- LanguageSwitcher component
- Page-specific translation dictionaries
- Language-specific typography

### Fonts

- Noto Sans Sinhala
- Noto Sans Tamil

Official agricultural names, scientific names,
measurements and source records are preserved
where official translations are unavailable.

Technology names and API identifiers remain unchanged.

---

## Technology Stack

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
| Fontsource | Local font integration |
| REST API | Agricultural data integration |
| localStorage | User preference persistence |
| ESLint | Code quality verification |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Production hosting |

---

## API Integration

AgriNova integrates with the Department of Agriculture,
Sri Lanka, through the CROPIX REST API.

### Official API Base URL

https://data.doa.gov.lk/cropix/api/v1

### API Documentation

https://apiweb.doa.gov.lk/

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

- Two-minute, session-memory dataset cache; validated results only
- Explicit Refresh invalidates the relevant dataset cache so fresh data is fetched
- No background polling or private API keys

- Asynchronous data fetching
- Response validation
- Paginated data retrieval
- Error handling
- Request cancellation in selected services
- URL encoding for crop identifiers
- Same-origin API requests
- Development proxy configuration
- Production proxy configuration

The application uses publicly accessible endpoints
that were tested without API credentials.

No private API keys are required by the current
application configuration.

---

## Agricultural Datasets

The following record counts were observed during
development.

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

## System Architecture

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

    B --> H[Settings Context]
    H --> I[Translation Dictionaries]
    H --> J[Browser Local Storage]

    C --> K[Charts and Data Tables]
```

### Development Architecture

During local development, API requests are forwarded
through the Vite development proxy.

```text
React Application
       |
       v
Vite Development Proxy
       |
       v
Department of Agriculture API
```

### Production Architecture

In production, Vercel rewrites forward API requests
to the official agricultural API.

```text
User Browser
       |
       v
Vercel Hosted React Application
       |
       v
Vercel API Rewrite
       |
       v
Department of Agriculture API
```

---

## Project Structure

```text
agrilanka/
|-- public/
|   |-- brand/
|   `-- images/
|
|-- src/
|   |-- assets/
|   |-- components/
|   |-- context/
|   |-- hooks/
|   |-- i18n/
|   |-- layouts/
|   |-- pages/
|   |-- services/
|   |-- types/
|   |-- utils/
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|
|-- .gitignore
|-- index.html
|-- package.json
|-- package-lock.json
|-- README.md
|-- vercel.json
`-- vite.config.ts
```

---

## Application Routes

### Public Website

| Route | Page |
|-------|------|
| / | Homepage |
| /crops | Crop Explorer |
| /crops/:cropId | Crop Details |
| /regions | Regional Information |
| /seasons | Agricultural Seasons |
| /about | About AgriNova |

### Dashboard

| Route | Page |
|-------|------|
| /dashboard | Dashboard Overview |
| /dashboard/crops | Crop Explorer |
| /dashboard/crops/:cropId | Crop Details |
| /dashboard/regions | Regional Information |
| /dashboard/seasons | Agricultural Seasons |
| /dashboard/analytics | Agricultural Analytics |
| /dashboard/data-explorer | Data Explorer |
| /dashboard/settings | Application Settings |

Unrecognized application routes display a custom
404 error page.

---

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- Internet connection

### Clone Repository

```bash
git clone https://github.com/Lakshan-2005/agrilanka.git
```

### Open Project Directory

```bash
cd agrilanka
```

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open:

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

Vercel production API rewrites are specific to the
deployed environment.

### Code Quality

```bash
npm run lint
npm test
```

---

## Production Deployment

AgriNova is deployed on Vercel.

| Setting | Configuration |
|---------|---------------|
| Hosting provider | Vercel |
| Hosting plan | Hobby |
| Framework | Vite |
| Production branch | main |
| Root directory | ./ |
| Build command | npm run build |
| Output directory | dist |
| Environment variables | None required |

### Deployment Configuration

The project uses the following vercel.json configuration:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://data.doa.gov.lk/cropix/api/v1/:path*"
    },
    {
      "source": "/((?!api/).*)",
      "destination": "/index.html"
    }
  ]
}
```

GitHub integration allows new production deployments
when updates are pushed to the main branch.

---

## Production Verification

The following production checks were documented for the previous release on December 29, 2026, Sri Lanka local time. They are historical, not a verification of this AgriNova redesign.

| Test | Result |
|------|--------|
| ESLint | Passed |
| TypeScript compilation | Passed |
| Vite production build | Passed |
| Build errors | 0 |
| Reported build warnings | 0 |
| GitHub push | Successful |
| Vercel deployment | Successful |
| Public website HTTP response | 200 OK |
| Provinces API | Successful |
| Crop Details API | Successful |
| Encoded crop identifier | Successful |

### Verified Production Endpoints

#### Provinces

https://agrilanka-snowy.vercel.app/api/admin-divisions/provinces

Result:

- API status: SUCCESSFUL
- HTTP status: 200 OK
- Records returned: 9

#### Individual Crop Details

https://agrilanka-snowy.vercel.app/api/crop-details/crops/filter?cropId=01%2F01%2F001

Result:

- API status: SUCCESSFUL
- HTTP status: 200 OK
- Crop: Paddy
- Scientific name: Oryza sativa
- Crop identifier: 01/01/001

### Example Official Agricultural Data

| Field | Value |
|-------|-------|
| Crop | Paddy |
| Scientific name | Oryza sativa |
| Crop type | Annual |
| Optimum temperature | 19 C to 35 C |
| Nursery establishment | 12 to 21 days |
| Harvesting | 85% panicle maturity |
| Family | POACEAE |

Additional browser, responsive and functional
testing is required to verify every application feature.

---

## Performance Optimization

The application includes several performance improvements:

- Route-based code splitting
- Lazy-loaded application pages
- Optimized production bundles
- Removal of unused 3D graphics dependencies
- WebP image compression
- Responsive layouts
- Local language font assets

### Optimization Results

| Resource | Before | After | Reduction |
|----------|-------:|------:|----------:|
| Homepage JS chunk | 943.85 KB | 12.93 KB | 98.63% |
| Hero image | 4134.54 KB | 298.55 KB | 92.78% |

These are historical optimization measurements
for individual resources.

They do not represent the total website download size.

### Previous Release Local Production Build

| Metric | Result |
|--------|--------|
| Vite version | 8.4.4 |
| Modules transformed | 3356 |
| Build duration | 456 ms |
| Main JavaScript bundle | 400.02 kB |
| Main JavaScript gzip size | 130.39 kB |
| Main CSS bundle | 81.92 kB |
| Main CSS gzip size | 24.71 kB |

Build duration depends on hardware and environment.

---

## Design System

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

## Assignment Requirements

| Requirement | Implementation |
|-------------|----------------|
| Minimum two API endpoints | Seven integrated endpoints |
| Data presentation | Cards, tables and charts |
| Search functionality | Implemented |
| Filtering | Implemented |
| Sorting | Implemented |
| Loading states | Implemented |
| Error handling | Implemented |
| Responsive design | Implemented |
| API credential protection | No private API keys required |
| Data visualization | Recharts |
| Multilingual support | English, Sinhala and Tamil |
| API result caching | Two-minute in-memory cache; manual refresh bypasses cache |
| Official source attribution | Public and dashboard footers; existing data-source labels |
| GitHub repository | Available |
| Live deployment | Available |
| Project documentation | README.md |

See [Assignment review](docs/assignment-review.md) for the requirement-by-requirement review, current verification limits and remaining submission actions. Implementation status does not replace final functional testing.

---



## Screenshots

These screenshots show the previous release. Replace them with screenshots of the updated site after checking live API data.

### Homepage

![AgriNova Homepage](docs/screenshots/home.png)

### Agricultural Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Crop Explorer

![Crop Explorer](docs/screenshots/crops.png)

### Regional Information

![Regions](docs/screenshots/regions.png)

### Agricultural Seasons

![Seasons](docs/screenshots/seasons.png)

### Agricultural Analytics

![Analytics](docs/screenshots/analytics.png)

### Data Visualization

![Charts](docs/screenshots/chart.png)

### Data Explorer

![Data Explorer](docs/screenshots/data-explorer.png)

### Application Settings

![Settings](docs/screenshots/settings.png)

---

## Security and Privacy

- No private API keys are included in the current frontend.
- Production API requests use a same-origin proxy.
- User preferences are stored locally in the browser.
- No user account is required to access agricultural data.
- The application is served over HTTPS.

---

## Limitations

- Live data availability depends on the external DOA API.
- Some crop records contain incomplete information.
- Some official crop image URLs may be expired.
- Missing images are handled using fallback components.
- Official agricultural records may change over time.
- Some source records are available only in English.
- Not all agricultural fields have official translations.
- Full production browser testing remains necessary.
- Agricultural information should be verified with official
  sources before making practical farming decisions.

AgriNova is an independent academic project and is not
an official government application.

---

## Future Improvements

- Expanded official multilingual agricultural datasets
- Further API caching improvements if needed
- Advanced geographical visualizations
- Additional agricultural data integrations
- Progressive Web App support
- Automated unit and integration testing
- Further accessibility improvements

---

## Developer

**Lakshan**

CA II - Agricultural Information System

GitHub:

https://github.com/Lakshan-2005

---

## Acknowledgements

- Department of Agriculture, Sri Lanka
- CROPIX Agricultural Data API
- React and TypeScript communities
- Vite
- Tailwind CSS
- Motion
- Recharts
- Lucide Icons
- Fontsource
- Vercel

Official Department of Agriculture website:

https://doa.gov.lk/

Agricultural data remains subject to the terms and
conditions of its original provider.

---

<p align="center">
  <strong>AgriNova</strong><br>
  Agricultural Intelligence Platform<br>
  Growing a smarter tomorrow.
</p>