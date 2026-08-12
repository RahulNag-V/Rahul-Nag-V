import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';

export default function NotFound({ type = 'app' }) {
  const isPublic = type === 'public';
  
  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center h-[calc(100vh-8rem)]">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-destructive/10 mb-6">
          <AlertTriangle className="w-12 h-12 text-destructive" />
        </div>
        <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          The page you are looking for doesn't exist or has been moved. 
          {isPublic ? " Check the URL or return to the homepage." : " Check the URL or return to the dashboard."}
        </p>
        <Link 
          to={isPublic ? "/" : "/app/dashboard"} 
          className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          {isPublic ? "Return to Homepage" : "Return to Dashboard"}
        </Link>
      </div>
    </PageContainer>
  );
}
