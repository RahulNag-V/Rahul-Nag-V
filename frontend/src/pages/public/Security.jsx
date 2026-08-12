import { ShieldAlert, EyeOff, Lock, ServerCrash, Key } from 'lucide-react';

export default function Security() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <h1 className="text-4xl font-black mb-4">Security & Ethics</h1>
      <p className="text-muted-foreground mb-12 text-lg">Responsible use guidelines and project limitations.</p>
      
      <div className="space-y-12">
        
        {/* Responsible Use */}
        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-6 text-primary flex items-center gap-3">
            <ShieldAlert className="w-6 h-6" /> Responsible Use
          </h2>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <ul className="space-y-4 text-foreground">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                <p><strong>NetSentinel is designed for offline analysis of network capture files.</strong> Do not deploy it as an inline intrusion prevention system (IPS).</p>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                <p><strong>Use only network traffic that you are authorized to analyze.</strong> Capturing and analyzing traffic from networks you do not own or have explicit permission to monitor may violate privacy laws.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                <p><strong>An ML anomaly is not automatically a confirmed attack.</strong> It simply indicates statistical deviation. Use the heuristic rules and raw traffic logs to confirm suspicious intent.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* Limitations */}
        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-6 flex items-center gap-3">
            <EyeOff className="w-6 h-6 text-muted-foreground" /> Technical Limitations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: ServerCrash, title: "PCAP-based analysis", desc: "The system is not guaranteed for real-time live interface monitoring under high throughput." },
              { icon: EyeOff, title: "Encrypted Traffic", desc: "Encrypted payloads limit deep packet inspection (DPI) capabilities. Detection relies heavily on metadata and flow characteristics." },
              { icon: Lock, title: "Feature Dependence", desc: "Detection coverage is limited strictly to the implemented model, extracted features, and predefined rules." },
              { icon: Key, title: "Rule Tuning", desc: "Rule thresholds require manual tuning. A threshold appropriate for a small home network will trigger massive false positives in an enterprise environment." }
            ].map((limit, i) => (
              <div key={i} className="p-4 bg-secondary/20 border border-border rounded-lg flex items-start gap-3">
                <limit.icon className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm mb-1">{limit.title}</h4>
                  <p className="text-xs text-muted-foreground">{limit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Future Scope */}
        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-6 flex items-center gap-3">
            <ServerCrash className="w-6 h-6 text-muted-foreground" /> Future Scope <span className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground ml-2 font-mono uppercase tracking-wider">Not Implemented</span>
          </h2>
          <p className="text-sm text-muted-foreground mb-4">The following features are conceptually possible but are deliberately omitted from the current academic project scope:</p>
          <div className="flex flex-wrap gap-2">
            {[
              "Real-time packet capture",
              "Online learning (ML)",
              "SIEM integration",
              "Cloud deployment",
              "Role-based access",
              "Automated incident response",
              "Distributed traffic monitoring",
              "Deep payload decryption"
            ].map((future, i) => (
              <span key={i} className="px-3 py-1.5 bg-background border border-border text-muted-foreground text-xs rounded-md shadow-sm">
                {future}
              </span>
            ))}
          </div>
        </section>
        
      </div>
    </div>
  );
}
