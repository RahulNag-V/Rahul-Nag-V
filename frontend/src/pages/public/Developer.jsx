import { Globe, Briefcase, Mail, User, Code2, Cpu, LineChart } from 'lucide-react';

export default function Developer() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <h1 className="text-4xl font-black mb-12 text-center">Developer</h1>
      
      <div className="flex flex-col md:flex-row gap-12 bg-card border border-border rounded-3xl p-8 shadow-sm">
        
        {/* Profile Sidebar */}
        <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left border-b md:border-b-0 md:border-r border-border pb-8 md:pb-0 md:pr-8">
          <div className="w-32 h-32 rounded-full bg-secondary border-4 border-background shadow-md flex items-center justify-center mb-6">
            <User className="w-16 h-16 text-muted-foreground" />
          </div>
          
          <h2 className="text-2xl font-bold mb-1">[Your Name]</h2>
          <div className="text-primary font-medium mb-4">Security Engineering Student</div>
          
          <div className="space-y-2 text-sm text-muted-foreground w-full mb-8">
            <div className="flex justify-between md:justify-start gap-4">
              <span className="font-semibold text-foreground">Dept:</span> [Department Name]
            </div>
            <div className="flex justify-between md:justify-start gap-4">
              <span className="font-semibold text-foreground">College:</span> [College Name]
            </div>
          </div>
          
          <div className="flex flex-col w-full gap-3">
            <a href="[GitHub URL]" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2 bg-secondary hover:bg-secondary/70 rounded-lg transition-colors text-sm font-medium">
              <Globe className="w-4 h-4" /> GitHub Profile
            </a>
            <a href="[LinkedIn URL]" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2 bg-secondary hover:bg-secondary/70 rounded-lg transition-colors text-sm font-medium">
              <Briefcase className="w-4 h-4" /> LinkedIn Profile
            </a>
            <a href="mailto:[Your Email]" className="flex items-center gap-3 px-4 py-2 bg-secondary hover:bg-secondary/70 rounded-lg transition-colors text-sm font-medium">
              <Mail className="w-4 h-4" /> Email Contact
            </a>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="md:w-2/3">
          <div className="mb-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" /> Why I Built NetSentinel
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              NetSentinel was developed to explore how network analysis, machine learning, and security visualization can be combined into a practical traffic-analysis workflow. I wanted to bridge the gap between abstract academic ML metrics and concrete, actionable security dashboards by proving that anomaly detection functions best when paired with deterministic rule sets.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" /> My Contribution
            </h3>
            
            <div className="space-y-6">
              <div className="p-5 bg-secondary/20 border border-border rounded-xl">
                <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Reference / Existing Work</h4>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  <li>Standard Scapy packet parsing libraries.</li>
                  <li>Base scikit-learn Isolation Forest algorithm implementation.</li>
                  <li>React and Tailwind CSS foundation frameworks.</li>
                </ul>
              </div>
              
              <div className="p-5 bg-primary/5 border border-primary/20 rounded-xl">
                <h4 className="font-bold text-sm tracking-wider text-primary mb-3">NetSentinel Implementation</h4>
                <ul className="list-disc pl-5 text-sm text-foreground space-y-2">
                  <li><strong>Network Analysis Integration:</strong> Custom algorithms merging packets into stateful flow structures.</li>
                  <li><strong>Feature Engineering:</strong> Statistical aggregations for anomaly detection inputs.</li>
                  <li><strong>Threat Detection Rules:</strong> Implemented heuristics for Port Scans and Traffic Floods.</li>
                  <li><strong>Risk Scoring:</strong> Developed the unified severity + ML confidence risk equation.</li>
                  <li><strong>Database & API:</strong> Fully designed FastAPI endpoints and SQLite SQLAlchemy relationships with isolated sessions.</li>
                  <li><strong>Security Dashboard:</strong> Built the entire React frontend bridging data visualization with threat analysis.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
