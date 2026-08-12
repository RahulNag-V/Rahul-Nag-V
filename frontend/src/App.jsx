import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ClerkProvider } from '@clerk/react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AxiosInterceptorProvider } from './components/auth/AxiosInterceptorProvider';

// Public Layout & Pages
import { PublicLayout } from './components/public/PublicLayout';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Project from './pages/public/Project';
import Technology from './pages/public/Technology';
import HowItWorks from './pages/public/HowItWorks';
import Features from './pages/public/Features';
import Developer from './pages/public/Developer';
import Documentation from './pages/public/Documentation';
import Security from './pages/public/Security';

// Auth Pages
import SignInPage from './pages/auth/SignInPage';
import SignUpPage from './pages/auth/SignUpPage';

// App Pages
import Dashboard from './pages/Dashboard';
import Traffic from './pages/Traffic';
import TrafficDetails from './pages/TrafficDetails';
import Alerts from './pages/Alerts';
import AlertDetails from './pages/AlertDetails';
import Analyze from './pages/Analyze';
import AnalysisHistory from './pages/AnalysisHistory';
import Model from './pages/Model';
import NotFound from './pages/NotFound';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!CLERK_PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

function AppLayout({ children }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background bg-ambient-gradient">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {children}
        </main>
      </div>
    </div>
  );
}

function OutletWrapper() {
  return <Outlet />;
}

function RouteListener() {
  const location = useLocation();
  
  useEffect(() => {
    const path = location.pathname;
    if (path === '/') document.title = 'NetSentinel | Network Security Analysis';
    else if (path === '/about') document.title = 'NetSentinel | About';
    else if (path === '/project') document.title = 'NetSentinel | Project';
    else if (path === '/how-it-works') document.title = 'NetSentinel | How It Works';
    else if (path === '/technology') document.title = 'NetSentinel | Technology';
    else if (path === '/features') document.title = 'NetSentinel | Features';
    else if (path === '/developer') document.title = 'NetSentinel | Developer';
    else if (path === '/documentation') document.title = 'NetSentinel | Documentation';
    else if (path === '/security') document.title = 'NetSentinel | Security';
    else if (path.startsWith('/sign-in')) document.title = 'NetSentinel | Sign In';
    else if (path.startsWith('/sign-up')) document.title = 'NetSentinel | Sign Up';
    else if (path.startsWith('/app')) document.title = 'NetSentinel | Application';
  }, [location]);

  return null;
}

export default function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <ThemeProvider>
        <AxiosInterceptorProvider>
          <BrowserRouter>
            <RouteListener />
            <Routes>
              {/* Public Website */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/project" element={<Project />} />
                <Route path="/technology" element={<Technology />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/features" element={<Features />} />
                <Route path="/developer" element={<Developer />} />
                <Route path="/documentation" element={<Documentation />} />
                <Route path="/security" element={<Security />} />
                
                <Route path="*" element={<NotFound type="public" />} />
              </Route>
              
              {/* Auth Routes (No Navbar/Footer) */}
              <Route path="/sign-in/*" element={<SignInPage />} />
              <Route path="/sign-up/*" element={<SignUpPage />} />

              {/* Application */}
              <Route path="/app" element={<ProtectedRoute><AppLayout><OutletWrapper /></AppLayout></ProtectedRoute>}>
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="traffic" element={<Traffic />} />
                <Route path="traffic/:id" element={<TrafficDetails />} />
                <Route path="alerts" element={<Alerts />} />
                <Route path="alerts/:id" element={<AlertDetails />} />
                <Route path="analyze" element={<Analyze />} />
                <Route path="history" element={<AnalysisHistory />} />
                <Route path="history/:id" element={<AnalysisHistory />} />
                <Route path="ml" element={<Model />} />
                <Route path="*" element={<NotFound type="app" />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AxiosInterceptorProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}
