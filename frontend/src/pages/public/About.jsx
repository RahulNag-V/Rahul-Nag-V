import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl page-transition-enter">
      <h1 className="text-4xl font-black mb-8">About NetSentinel</h1>
      
      <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none space-y-6 text-muted-foreground">
        <p className="text-lg text-foreground font-medium">
          NetSentinel is built as an academic network-security analysis project focusing on the intersection of classical rule-based threat detection and modern unsupervised machine learning.
        </p>
        
        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">What Problem It Addresses</h2>
        <p>
          Traditional network monitoring relies heavily on strict signatures and thresholds. While effective against known attacks, this approach struggles to identify novel anomalous behavior. Conversely, purely ML-based systems often suffer from high false-positive rates and lack interpretability—an anomaly is not automatically an attack.
        </p>
        
        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">The Approach</h2>
        <p>
          NetSentinel explores a hybrid approach. It parses offline PCAP files, constructs bidirectional network flows, and extracts statistical features. An Isolation Forest model identifies anomalous flows based on deviations from the dataset's norm. Simultaneously, explicit deterministic rules scan the traffic for selected suspicious patterns (such as port scans or traffic floods). 
        </p>
        <p>
          By bridging these two methodologies, NetSentinel provides security context: highlighting when anomalous traffic also violates known security policies, and calculating a unified risk score.
        </p>
        
        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Intended Use</h2>
        <p>
          NetSentinel is intended for academic research, engineering exploration, and educational offline traffic analysis. It provides a visual dashboard to understand network behavior and test detection theories. It is not designed to be a real-time, commercial enterprise security operations center (SOC) replacement.
        </p>
        
        <div className="mt-12 p-6 bg-secondary/30 rounded-xl border border-border text-center">
          <p className="font-semibold text-foreground mb-4">Ready to try it?</p>
          <Link to="/app" className="inline-block px-6 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors">
            Launch Application
          </Link>
        </div>
      </div>
    </div>
  );
}
