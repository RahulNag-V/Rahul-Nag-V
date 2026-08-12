import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export function PublicFooter() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <span className="font-black tracking-wider text-lg text-foreground">
                NetSentinel
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              ML-assisted network traffic analysis and security monitoring.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wider">Product</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/features" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link></li>
              <li><Link to="/app" className="hover:text-primary transition-colors text-primary font-medium">Launch App</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wider">Resources</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/documentation" className="hover:text-primary transition-colors">Documentation</Link></li>
              <li><Link to="/project" className="hover:text-primary transition-colors">Project</Link></li>
              <li><Link to="/technology" className="hover:text-primary transition-colors">Technology</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wider">Developer</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/developer" className="hover:text-primary transition-colors">Developer Profile</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">GitHub</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wider">Legal & Info</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/security" className="hover:text-primary transition-colors">Security & Ethics</Link></li>
              <li><Link to="/security" className="hover:text-primary transition-colors">Limitations</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>&copy; 2026 NetSentinel</div>
          <div className="bg-secondary/50 px-3 py-1 rounded-full border border-border">Academic Project</div>
        </div>
      </div>
    </footer>
  );
}
