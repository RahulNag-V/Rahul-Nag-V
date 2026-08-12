import { CheckCircle2 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "PCAP Upload",
      what: "Allows users to upload offline .pcap or .pcapng files via a drag-and-drop interface.",
      why: "Offline capture files are the universal standard for network traffic analysis and forensic evaluation.",
      sees: "A clean upload area that validates file extensions and provides real-time uploading progress."
    },
    {
      title: "Traffic Analysis & Flow Extraction",
      what: "Groups stateless individual packets into stateful, bi-directional network flows.",
      why: "Flow analysis provides a macro-level view of communication, which is computationally easier to analyze than millions of individual packets.",
      sees: "A detailed Traffic Explorer table with filterable columns for Source, Destination, Protocol, and Byte/Packet counts."
    },
    {
      title: "ML Anomaly Detection",
      what: "Evaluates each network flow using an Isolation Forest model to detect statistical outliers.",
      why: "To find zero-day patterns, unusual data exfiltration, or bizarre communication shapes that hardcoded rules might miss.",
      sees: "An 'Anomaly Score' and 'Prediction' tag on each flow record, alongside model performance metrics."
    },
    {
      title: "Rule-Based Threat Detection",
      what: "Scans flows against deterministic heuristics (e.g. rapid SYN packets targeting multiple ports).",
      why: "Provides explicit, explainable detection for known malicious intent, which complements the ambiguity of ML anomalies.",
      sees: "A Security Alerts table detailing the specific Threat Rule triggered, along with clear timestamp and scoping evidence."
    },
    {
      title: "Risk Scoring",
      what: "Calculates an integer Risk Score combining the severity of a rule violation and the confidence of an ML anomaly.",
      why: "Helps analysts prioritize which findings require immediate investigation.",
      sees: "A color-coded Risk metric (0-100) and Severity Level (LOW, MEDIUM, HIGH, CRITICAL) attached to every alert."
    },
    {
      title: "Analysis Isolation",
      what: "Segments every uploaded PCAP into its own unique Analysis Session ID within the database.",
      why: "Ensures that different PCAP files do not pollute each other's statistics or trigger cross-file alerts.",
      sees: "A history log of past uploads, allowing the user to seamlessly switch context between different historical captures."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black mb-4">Detailed Features</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A breakdown of the core capabilities powering NetSentinel's analysis pipeline.
        </p>
      </div>

      <div className="space-y-12">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-card border border-border p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              {feature.title}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-secondary/20 p-4 rounded-lg border border-border">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">What it does</div>
                <div className="text-sm text-foreground">{feature.what}</div>
              </div>
              <div className="bg-secondary/20 p-4 rounded-lg border border-border">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Why it exists</div>
                <div className="text-sm text-foreground">{feature.why}</div>
              </div>
              <div className="bg-secondary/20 p-4 rounded-lg border border-border">
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">What you see</div>
                <div className="text-sm text-foreground font-medium">{feature.sees}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
