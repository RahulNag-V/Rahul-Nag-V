import { Link } from 'react-router-dom';
import { Network, Search, Shield, Zap, Activity, Database, CheckCircle, BarChart3, Clock, AlertTriangle } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden border-b border-border page-transition-enter">
        <div className="absolute inset-0 bg-secondary/20 z-0"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6 border border-border">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Network Security Analysis Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight mb-6">
              Understand Your Network.<br />
              <span className="text-gradient">Detect What Looks Wrong.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              NetSentinel analyzes network traffic from PCAP captures, identifies anomalous behavior, detects selected suspicious traffic patterns, and presents the results through an interactive security dashboard.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/app" className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg shadow hover-lift focus:ring-2 focus:ring-primary/50 text-center">
                Launch NetSentinel
              </Link>
              <Link to="/project" className="w-full sm:w-auto px-8 py-3.5 bg-secondary text-foreground font-semibold rounded-lg border border-border hover:bg-secondary/70 transition-colors text-center">
                Explore Project
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>
            <div className="relative glass-card rounded-2xl p-6 overflow-hidden group hover-lift">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="col-span-2 flex items-center justify-between p-4 glass rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Network className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Network Traffic</div>
                      <div className="text-xs text-muted-foreground">PCAP Analysis</div>
                    </div>
                  </div>
                  <div className="animate-pulse w-2 h-2 rounded-full bg-success"></div>
                </div>
                <div className="p-4 glass rounded-lg">
                  <Activity className="w-5 h-5 text-warning mb-2" />
                  <div className="text-sm font-bold">ML Detection</div>
                  <div className="text-xs text-muted-foreground mt-1">Isolation Forest</div>
                </div>
                <div className="p-4 glass rounded-lg">
                  <Shield className="w-5 h-5 text-destructive mb-2" />
                  <div className="text-sm font-bold">Threat Rules</div>
                  <div className="text-xs text-muted-foreground mt-1">Pattern Matching</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-2"><Database className="w-4 h-4 text-primary" /> PCAP Analysis</div>
            <div className="flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> ML Anomaly Detection</div>
            <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Threat Detection</div>
            <div className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-primary" /> Risk Scoring</div>
            <div className="flex items-center gap-2"><BarChart3 className="w-4 h-4 text-primary" /> Security Dashboard</div>
          </div>
        </div>
      </section>

      {/* Pipeline Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">From Raw Traffic to Actionable Insight</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">NetSentinel employs a structured analysis pipeline combining classical packet parsing with machine learning.</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0"></div>
              
              {[
                { title: 'Packet Parsing', icon: Database, desc: 'Read offline PCAP/PCAPNG files.' },
                { title: 'Flow Construction', icon: Network, desc: 'Group packets into bi-directional flows.' },
                { title: 'ML Detection', icon: Activity, desc: 'Unsupervised anomaly scoring.' },
                { title: 'Dashboard', icon: BarChart3, desc: 'Visual security review.' }
              ].map((step, i) => (
                <div key={i} className="relative z-10 p-6 glass-card rounded-xl hover-lift text-center">
                  <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 ring-4 ring-primary/5">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ML + Rules Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">Machine Learning + Explainable Detection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">An anomaly is not automatically an attack. The system combines anomaly detection with explicit security rules to provide more useful analysis.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            <div className="flex-1 p-8 glass-card rounded-2xl text-center hover-lift">
              <Activity className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Machine Learning</h3>
              <p className="text-sm text-muted-foreground">Find unusual behavior. Identifies traffic deviating from established baselines.</p>
            </div>
            
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-black text-2xl shadow-lg z-10 shrink-0">
              +
            </div>
            
            <div className="flex-1 p-8 glass-card rounded-2xl text-center hover-lift">
              <Shield className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Rule-Based Analysis</h3>
              <p className="text-sm text-muted-foreground">Provide interpretable evidence for selected suspicious traffic patterns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">Key Features</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'PCAP Analysis', desc: 'Upload network capture files for offline analysis.' },
              { title: 'Network Flow Analysis', desc: 'Transform packet-level traffic into analyzable network flows.' },
              { title: 'ML-Assisted Detection', desc: 'Identify traffic behavior that differs from learned patterns.' },
              { title: 'Rule-Based Threats', desc: 'Detect selected suspicious patterns using interpretable rules.' },
              { title: 'Risk Scoring', desc: 'Assign calculated risk information to detected security events.' },
              { title: 'Security Dashboard', desc: 'Present traffic, anomalies, alerts and analysis results visually.' },
              { title: 'Analysis History', desc: 'Maintain independent analysis sessions without data overlap.' },
              { title: 'Alert Deduplication', desc: 'Prevent repeated alerts for the same detection event.' }
            ].map((f, i) => (
              <div key={i} className="p-6 glass-card rounded-xl hover-lift">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <h3 className="font-bold">{f.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-24 bg-card border-t border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">Security Analysis, At a Glance</h2>
            <p className="text-muted-foreground">PREVIEW MOCKUP</p>
          </div>
          <div className="max-w-5xl mx-auto glass-card rounded-2xl overflow-hidden hover-lift" style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 20px hsl(var(--primary) / 0.1)' }}>
            <div className="h-12 bg-secondary/30 border-b border-border flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
              <div className="w-3 h-3 rounded-full bg-warning/80"></div>
              <div className="w-3 h-3 rounded-full bg-success/80"></div>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-80 pointer-events-none">
              <div className="p-6 glass rounded-xl text-center">
                <div className="text-xs font-bold text-muted-foreground uppercase mb-2">Total Flows</div>
                <div className="text-4xl font-black text-foreground">1,204</div>
              </div>
              <div className="p-6 glass rounded-xl text-center">
                <div className="text-xs font-bold text-muted-foreground uppercase mb-2">Anomalies</div>
                <div className="text-4xl font-black text-warning">42</div>
              </div>
              <div className="p-6 glass rounded-xl text-center">
                <div className="text-xs font-bold text-muted-foreground uppercase mb-2">Alerts</div>
                <div className="text-4xl font-black text-destructive">3</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-12">Analyze a PCAP in Four Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
            <div className="p-4">
              <div className="text-4xl font-black text-primary/20 mb-2">1</div>
              <h3 className="font-bold mb-2">Upload</h3>
              <p className="text-sm text-muted-foreground">Upload a .pcap / .pcapng capture.</p>
            </div>
            <div className="p-4">
              <div className="text-4xl font-black text-primary/20 mb-2">2</div>
              <h3 className="font-bold mb-2">Analyze</h3>
              <p className="text-sm text-muted-foreground">NetSentinel parses traffic and constructs network flows.</p>
            </div>
            <div className="p-4">
              <div className="text-4xl font-black text-primary/20 mb-2">3</div>
              <h3 className="font-bold mb-2">Detect</h3>
              <p className="text-sm text-muted-foreground">ML and rule-based analysis evaluate the traffic.</p>
            </div>
            <div className="p-4">
              <div className="text-4xl font-black text-primary/20 mb-2">4</div>
              <h3 className="font-bold mb-2">Investigate</h3>
              <p className="text-sm text-muted-foreground">Review anomalies, alerts, evidence and risk information.</p>
            </div>
          </div>
          <Link to="/app" className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold rounded-lg shadow-lg hover-lift">
            Launch Application
          </Link>
        </div>
      </section>
    </div>
  );
}
