import { SignIn } from '@clerk/react';
import { useTheme } from '../../context/ThemeContext';
import { dark } from '@clerk/themes';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function SignInPage() {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative py-12 overflow-hidden bg-background">
      
      {/* Back to Home Button */}
      <div className="absolute top-8 left-8 z-20">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors bg-secondary/20 hover:bg-secondary/40 px-4 py-2 rounded-lg border border-border/50 backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>

      {/* Premium Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse pointer-events-none"></div>
      
      <div className="mb-10 text-center relative z-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(var(--primary),0.2)]">
          Welcome Back
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-foreground/50">
          Sign in to NetSentinel
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Access your advanced network security analysis workspace.
        </p>
      </div>

      <div className="relative z-10 w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
        <SignIn 
          routing="path" 
          path="/sign-in" 
          signUpUrl="/sign-up" 
          appearance={{
            baseTheme: theme === 'dark' ? dark : undefined, 
            variables: {
              colorPrimary: '#00d4ea',
              borderRadius: '0.75rem',
            },
            elements: {
              rootBox: 'w-full',
              card: 'bg-card border border-border/60 shadow-xl rounded-2xl w-full m-0',
              headerTitle: 'hidden',
              headerSubtitle: 'hidden',
              dividerLine: 'bg-border',
              dividerText: 'text-muted-foreground font-medium',
              socialButtonsBlockButton: 'border-border bg-secondary/30 hover:bg-secondary/70 transition-all duration-200',
              socialButtonsBlockButtonText: 'text-foreground font-semibold',
              socialButtonsProviderIcon__github: theme === 'dark' ? 'invert' : '',
              formButtonPrimary: 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 font-bold',
              formFieldLabel: 'text-foreground font-semibold mb-1.5',
              formFieldInput: 'border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-200 text-foreground placeholder:text-muted-foreground/70',
              footer: 'bg-transparent border-t border-border/50',
              footerActionText: 'text-muted-foreground',
              footerActionLink: 'text-primary hover:text-primary/80 font-bold transition-colors',
              identityPreview: 'bg-secondary/40 border border-border',
              identityPreviewText: 'text-foreground',
              identityPreviewEditButton: 'text-primary hover:text-primary/80',
            }
          }}
        />
      </div>
    </div>
  );
}
