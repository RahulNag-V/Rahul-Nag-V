import { BookOpen, AlertCircle } from 'lucide-react';

export default function Documentation() {
  const docs = [
    "Getting Started",
    "Architecture",
    "API",
    "ML Pipeline",
    "Threat Detection",
    "Risk Model",
    "Analysis Scope",
    "Testing",
    "Limitations"
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black mb-4">Documentation</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Technical specifications, architecture references, and API contracts.
        </p>
      </div>

      <div className="bg-warning/10 border border-warning/20 p-6 rounded-xl flex items-start gap-4 mb-12">
        <AlertCircle className="w-6 h-6 text-warning shrink-0" />
        <div>
          <h3 className="font-bold text-warning mb-1">Documentation Location</h3>
          <p className="text-sm text-warning/80 leading-relaxed">
            All detailed documentation files (including architecture diagrams, API specs, and final audit reports) are available directly within the project repository under the <code>/docs</code> directory. They are not currently exposed as web-accessible markdown pages in this deployment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {docs.map((doc, i) => (
          <div key={i} className="p-6 bg-card border border-border rounded-xl flex flex-col items-center justify-center text-center group cursor-not-allowed opacity-70">
            <BookOpen className="w-6 h-6 text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
            <h4 className="font-bold text-foreground text-sm">{doc}</h4>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2">In Repository</div>
          </div>
        ))}
      </div>
    </div>
  );
}
