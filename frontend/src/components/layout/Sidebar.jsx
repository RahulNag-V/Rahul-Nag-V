import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Activity, AlertTriangle, Search, Clock, Cpu } from 'lucide-react';

import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const navItems = [
  { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/app/traffic', label: 'Traffic', icon: Activity },
  { path: '/app/alerts', label: 'Security Alerts', icon: AlertTriangle },
  { path: '/app/analyze', label: 'Analyze PCAP', icon: Search },
  { path: '/app/history', label: 'Analysis History', icon: Clock },
  { path: '/app/ml', label: 'ML Model', icon: Cpu },
];

export function Sidebar() {
  return (
    <aside className="w-64 glass flex flex-col h-full shrink-0 z-20 border-r-0 border-r-border/50">
      <div className="h-16 flex items-center px-6 border-b border-border shadow-sm">
        <h1 className="text-lg font-bold tracking-widest text-primary flex items-center gap-2">
          NetSentinel
        </h1>
      </div>
      <nav className="flex-1 py-6 overflow-y-auto">
        <div className="px-4 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Monitoring
        </div>
        <ul className="space-y-1 px-3 mb-6">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 text-sm font-medium relative overflow-hidden ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground hover:bg-primary/5 hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md"></div>
                    )}
                    <item.icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-border bg-secondary/30">
        <Link to="/" className="flex items-center justify-center gap-2 w-full py-2 mb-3 bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-md transition-colors text-sm font-medium">
          <Home className="w-4 h-4" />
          Back to Website
        </Link>
        <div className="text-xs text-muted-foreground text-center font-medium">
          NetSentinel v1.0.0
        </div>
      </div>
    </aside>
  );
}
