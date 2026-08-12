import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { UserButton } from '@clerk/react';
import apiClient from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const routeNames = {
  '/dashboard': 'Dashboard',
  '/traffic': 'Traffic Explorer',
  '/alerts': 'Security Alerts',
  '/analyze': 'Analyze PCAP',
  '/analysis': 'Analysis History',
  '/model': 'ML Model Metrics',
};

export function Header() {
  const location = useLocation();
  const [isOnline, setIsOnline] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let isMounted = true;
    const checkStatus = async () => {
      try {
        await apiClient.get('/api/dashboard');
        if (isMounted) setIsOnline(true);
      } catch (err) {
        if (isMounted) setIsOnline(false);
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 30000); // Check every 30s
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const currentPath = location.pathname;
  let pageTitle = 'Dashboard';
  
  // Basic route matching
  for (const [route, name] of Object.entries(routeNames)) {
    if (currentPath.startsWith(route)) {
      pageTitle = name;
      break;
    }
  }

  return (
    <header className="h-16 flex items-center justify-between px-6 glass z-10 shrink-0 border-b-0 border-b-border/50">
      <div className="flex items-center text-sm">
        <span className="text-muted-foreground tracking-wide uppercase text-xs font-semibold mr-3">Network Security</span>
        <span className="text-muted-foreground mr-3">/</span>
        <span className="text-foreground font-semibold">{pageTitle}</span>
      </div>
      <div className="flex items-center gap-4 text-xs font-medium">
        <Link 
          to="/" 
          className="text-muted-foreground hover:text-foreground transition-colors mr-2 hidden sm:block"
        >
          Back to Website
        </Link>
        <button
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="p-2 rounded-md bg-secondary/50 border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 flex items-center justify-center"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-secondary/50 border border-border">
          <span className="relative flex h-2 w-2">
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isOnline ? 'bg-success' : 'bg-destructive'
              }`}
            ></span>
          </span>
          <span className={isOnline ? 'text-success' : 'text-destructive'}>
            {isOnline ? 'System Online' : 'System Offline'}
          </span>
        </div>
        <div className="pl-2 border-l border-border flex items-center">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
}
