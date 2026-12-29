import {
  lazy,
  Suspense,
  useEffect,
} from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Outlet,
} from 'react-router-dom'

import {
  SettingsProvider,
} from './context/SettingsContext'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'

import DashboardLayout from './layouts/DashboardLayout'

// Lazy-loaded pages

const Home = lazy(() => import('./pages/Home'))

const Dashboard = lazy(() => import('./pages/Dashboard'))

const Regions = lazy(() => import('./pages/Regions'))

const Crops = lazy(() => import('./pages/Crops'))

const CropDetails = lazy(() => import('./pages/CropDetails'))

const Seasons = lazy(() => import('./pages/Seasons'))

const Analytics = lazy(() => import('./pages/Analytics'))

const DataExplorer = lazy(() => import('./pages/DataExplorer'))

const Settings = lazy(() => import('./pages/Settings'))

const About = lazy(() => import('./pages/About'))

const NotFound = lazy(() => import('./pages/NotFound'))

// Scroll restoration

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

// Public website layout

function PublicLayout() {
  return (
    <div className="public-shell">

      <Navbar />

      <Suspense fallback={<PageLoader />}>

        <Outlet />

      </Suspense>

      <Footer />

    </div>
  )
}

// Dashboard loading boundary

function DashboardWorkspace() {
  return (
    <Suspense fallback={<PageLoader />}>

      <Outlet />

    </Suspense>
  )
}

// Main application

export default function App() {
  return (
    <SettingsProvider>

      <BrowserRouter>

        <ScrollToTop />

        <Routes>

          {/* Public website */}

          <Route element={<PublicLayout />}>

            <Route
              index
              element={<Home />}
            />

            <Route
              path="crops"
              element={<Crops />}
            />

            <Route
              path="crops/:cropId"
              element={<CropDetails />}
            />

            <Route
              path="regions"
              element={<Regions />}
            />

            <Route
              path="seasons"
              element={<Seasons />}
            />

            <Route
              path="about"
              element={<About />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Route>

          {/* Dashboard workspace */}

          <Route
            path="/dashboard"
            element={<DashboardLayout />}
          >

            <Route element={<DashboardWorkspace />}>

              <Route
                index
                element={<Dashboard />}
              />

              <Route
                path="crops"
                element={<Crops />}
              />

              <Route
                path="crops/:cropId"
                element={<CropDetails />}
              />

              <Route
                path="regions"
                element={<Regions />}
              />

              <Route
                path="seasons"
                element={<Seasons />}
              />

              <Route
                path="analytics"
                element={<Analytics />}
              />

              <Route
                path="data-explorer"
                element={<DataExplorer />}
              />

              <Route
                path="settings"
                element={<Settings />}
              />

              <Route
                path="*"
                element={<NotFound />}
              />

            </Route>

          </Route>

        </Routes>

      </BrowserRouter>

    </SettingsProvider>
  )
}