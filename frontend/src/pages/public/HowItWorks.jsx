import { Database, Shield, Activity, Share2, Network, BarChart3, ChevronRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Database,
      title: "PCAP Upload & Parsing",
      input: "Raw .pcap or .pcapng file",
      process: "Scapy reads the binary file, iterating through frames to extract foundational IP and Transport layer headers.",
      output: "Structured packet representations"
    },
    {
      icon: Network,
      title: "Flow Construction",
      input: "Packet sequence",
      process: "Packets are grouped using a 5-tuple hash (Src IP, Dst IP, Src Port, Dst Port, Protocol). Bi-directional statistics are calculated.",
      output: "Aggregated Network Flows"
    },
    {
      icon: Share2,
      title: "Feature Engineering & Preprocessing",
      input: "Network Flows",
      process: "Categorical properties (like protocols) are encoded. Numerical properties (like bytes/sec) are scaled and normalized.",
      output: "Numerical Feature Vectors"
    },
    {
      icon: Activity,
      title: "Isolation Forest ML Inference",
      input: "Feature Vectors",
      process: "An unsupervised Isolation Forest model predicts whether the flow structure isolates easily (Anomaly) or requires deep traversal (Normal).",
      output: "Anomaly Predictions & Scores"
    },
    {
      icon: Shield,
      title: "Rule-Based Threat Detection",
      input: "Flows & Packets",
      process: "Deterministic rule engines scan the flow sequence for specific signatures, such as vertical port sweeps or high-rate SYN packets.",
      output: "Security Findings"
    },
    {
      icon: AlertTriangle,
      title: "Risk Scoring",
      input: "Anomalies & Security Findings",
      process: "Findings are deduplicated. The engine calculates an overall risk score utilizing both ML confidence and Rule severity.",
      output: "Deduplicated Security Alerts"
    },
    {
      icon: BarChart3,
      title: "Database & Dashboard",
      input: "Analysis Artifacts",
      process: "All flows, alerts, and metadata are saved to an isolated session ID in SQLite, then served via REST to the frontend dashboard.",
      output: "Interactive Visualizations"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <h1 className="text-4xl font-black mb-8 text-center">How It Works</h1>
      <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
        NetSentinel utilizes a comprehensive processing pipeline. Data flows sequentially from raw binary capture files through machine learning inference and rule evaluations before reaching the user interface.
      </p>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-6 bg-card border border-border p-6 rounded-xl shadow-sm hover:border-primary/50 transition-colors relative">
            
            {/* Visual connector line (hide on last item) */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute left-[3.25rem] top-full w-0.5 h-6 bg-border -mt-px z-0"></div>
            )}
            
            <div className="w-14 h-14 shrink-0 bg-secondary flex items-center justify-center rounded-full border border-border relative z-10 text-foreground">
              <step.icon className="w-6 h-6" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-secondary/30 p-3 rounded-md border border-border">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Input</div>
                  <div className="font-medium">{step.input}</div>
                </div>
                
                <div className="bg-secondary/30 p-3 rounded-md border border-border">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Processing</div>
                  <div className="text-muted-foreground">{step.process}</div>
                </div>
                
                <div className="bg-secondary/30 p-3 rounded-md border border-border">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Output</div>
                  <div className="font-medium text-primary">{step.output}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Ensure icon is available for import locally in the file
import { AlertTriangle } from 'lucide-react';
