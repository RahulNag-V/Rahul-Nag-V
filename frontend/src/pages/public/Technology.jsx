import { Server, Layout, Database, Network, Activity, TestTube } from 'lucide-react';

export default function Technology() {
  const categories = [
    {
      title: "Frontend",
      icon: Layout,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
      items: [
        { name: "React", desc: "Component-based UI library." },
        { name: "Vite", desc: "Next-generation frontend tooling and bundler." },
        { name: "Tailwind CSS", desc: "Utility-first CSS framework for rapid styling." },
        { name: "Recharts", desc: "Composable charting library built on React components." }
      ]
    },
    {
      title: "Backend",
      icon: Server,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      items: [
        { name: "FastAPI", desc: "Modern, fast web framework for building APIs." },
        { name: "Python 3", desc: "Core backend language for processing and logic." },
        { name: "Pydantic", desc: "Data validation and settings management." },
        { name: "Uvicorn", desc: "ASGI web server implementation." }
      ]
    },
    {
      title: "Database",
      icon: Database,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/20",
      items: [
        { name: "SQLite", desc: "C-language library that implements a small, fast SQL database." },
        { name: "SQLAlchemy", desc: "Python SQL toolkit and Object Relational Mapper." },
        { name: "Alembic", desc: "Lightweight database migration tool for SQLAlchemy." }
      ]
    },
    {
      title: "Network Processing",
      icon: Network,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
      items: [
        { name: "Scapy", desc: "Packet manipulation program and library for network discovery and parsing." },
        { name: "Custom Flow Extractor", desc: "Algorithms bridging stateless packets into stateful flows." }
      ]
    },
    {
      title: "Machine Learning",
      icon: Activity,
      color: "text-rose-500",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/20",
      items: [
        { name: "scikit-learn", desc: "Machine learning library for Python." },
        { name: "Isolation Forest", desc: "Algorithm used for unsupervised anomaly detection." },
        { name: "Pandas & NumPy", desc: "Data manipulation, structuring, and mathematical processing." }
      ]
    },
    {
      title: "Testing & Validation",
      icon: TestTube,
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
      items: [
        { name: "Pytest", desc: "Framework for writing small, readable, and scalable tests." },
        { name: "Synthetic PCAPs", desc: "Controlled fixtures ensuring deterministic testing." }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl page-transition-enter">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black mb-4">Technology Stack</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          NetSentinel integrates a modern frontend architecture with a robust Python backend ecosystem to process, analyze, and visualize network data effectively.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.bgColor} ${cat.color} ${cat.borderColor} border`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold">{cat.title}</h2>
            </div>
            
            <ul className="space-y-4">
              {cat.items.map((item, j) => (
                <li key={j}>
                  <div className="font-semibold text-foreground">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
