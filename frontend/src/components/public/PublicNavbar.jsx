import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth, UserButton } from '@clerk/react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, Shield } from 'lucide-react';

export function PublicNavbar() {
  const { theme, toggleTheme } = useTheme();
  const { isSignedIn } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Project', path: '/project' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Technology', path: '/technology' },
    { name: 'Features', path: '/features' },
    { name: 'Developer', path: '/developer' },
    { name: 'Documentation', path: '/documentation' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <span className="font-black tracking-wider text-lg bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            NetSentinel
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-md bg-secondary/50 border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          {!isSignedIn ? (
            <>
              <Link
                to="/sign-in"
                className="px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/app"
                className="px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-md shadow-sm hover:shadow hover:bg-primary/90 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                Launch Application
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/app"
                className="px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mr-2"
              >
                Open Dashboard
              </Link>
              <UserButton afterSignOutUrl="/" />
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-md bg-secondary/50 border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md bg-secondary/50 border border-border text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-background border-b border-border shadow-lg page-transition-enter">
          <div className="flex flex-col px-4 py-4 gap-2">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
              {!isSignedIn ? (
                <>
                  <Link
                    to="/sign-in"
                    onClick={closeMenu}
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold rounded-md transition-colors border border-border hover:bg-secondary"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/app"
                    onClick={closeMenu}
                    className="flex items-center justify-center w-full px-4 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-md shadow-sm transition-all"
                  >
                    Launch Application
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/app"
                    onClick={closeMenu}
                    className="flex items-center justify-center w-full px-4 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-md shadow-sm transition-all"
                  >
                    Open Dashboard
                  </Link>
                  <div className="flex justify-center p-2">
                    <UserButton afterSignOutUrl="/" />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
