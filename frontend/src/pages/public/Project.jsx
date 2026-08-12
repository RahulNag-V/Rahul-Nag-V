export default function Project() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl page-transition-enter">
      <h1 className="text-4xl font-black mb-8">Project Specifications</h1>
      
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-4">Project Overview</h2>
          <p className="text-muted-foreground leading-relaxed">
            NetSentinel is an academic networking and cybersecurity project developed to demonstrate the parsing, processing, and analysis of offline network capture files using a combination of classical deterministic rule engines and unsupervised machine learning algorithms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-4">Objectives</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>Analyze network traffic from standard PCAP files.</li>
            <li>Identify anomalous behavior using machine learning.</li>
            <li>Detect selected suspicious patterns (e.g., port scans, floods) via rule-based heuristics.</li>
            <li>Provide interpretable security alerts rooted in explicit evidence.</li>
            <li>Calculate risk scores based on anomaly confidence and threat severity.</li>
            <li>Visualize results through a comprehensive, isolated session dashboard.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-4">System Architecture</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The architecture utilizes a strict separation of concerns, divided between a Python/FastAPI backend and a React frontend. The backend orchestrates PCAP parsing (Scapy), flow feature extraction, ML inference (scikit-learn Isolation Forest), and threat evaluation. Output is persisted to a relational SQLite database via SQLAlchemy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold border-b border-border pb-2 mb-4">Limitations</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>PCAP-based offline analysis only; not guaranteed for real-time live interface monitoring.</li>
            <li>An ML anomaly equates to statistical deviance, not a confirmed attack.</li>
            <li>Detection coverage is strictly limited to the extracted features and explicitly configured heuristic rules.</li>
            <li>Heuristic rule thresholds require manual tuning depending on the expected environment baseline.</li>
            <li>Encrypted traffic payloads limit deep packet inspection capabilities.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
