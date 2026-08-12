import { Outlet } from 'react-router-dom';
import { PublicNavbar } from './PublicNavbar';
import { PublicFooter } from './PublicFooter';

export function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background bg-ambient-gradient text-foreground selection:bg-primary/20">
      <PublicNavbar />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
