import { PageContainer } from '../components/layout/PageContainer';
import { StatCard } from '../components/dashboard/StatCard';
import { TrafficChart } from '../components/dashboard/TrafficChart';
import { ProtocolChart } from '../components/dashboard/ProtocolChart';
import { ThreatChart } from '../components/dashboard/ThreatChart';
import { RecentAlerts } from '../components/dashboard/RecentAlerts';
import { useDashboard } from '../hooks/useDashboard';
import { useAlerts } from '../hooks/useAlerts';
import { Activity, AlertTriangle, CheckCircle, ShieldAlert, Zap, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dashboardAPI } from '../services/api';
import { useState } from 'react';

import { useSearchParams } from 'react-router-dom';

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  
  const { data: stats, loading: statsLoading, error: statsError } = useDashboard(sessionId);
  const { data: alertsData, loading: alertsLoading } = useAlerts({ page_size: 5, analysis_session_id: sessionId });
  const [clearing, setClearing] = useState(false);

  const handleClearData = async () => {
    if (window.confirm("Are you sure you want to clear all analysis data and uploads? This cannot be undone.")) {
      setClearing(true);
      try {
        await dashboardAPI.clearData();
        window.location.reload();
      } catch (err) {
        console.error("Failed to clear data:", err);
        alert("Failed to clear system data.");
      } finally {
        setClearing(false);
      }
    }
  };

  const actionButton = (
    <button 
      onClick={handleClearData} 
      disabled={clearing}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-card text-destructive hover:bg-destructive/10 border border-destructive/30 hover:border-destructive rounded-md transition-all duration-200 disabled:opacity-50 group shadow-sm"
    >
      <Trash2 className="w-4 h-4 opacity-70 group-hover:opacity-100" />
      {clearing ? 'Clearing...' : 'Clear Data'}
    </button>
  );

  if (statsLoading || alertsLoading) {
    return (
      <PageContainer title="Dashboard" action={actionButton}>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageContainer>
    );
  }

  if (statsError) {
    return (
      <PageContainer title="Dashboard" action={actionButton}>
        <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl shadow-sm text-sm flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          {statsError}
        </div>
      </PageContainer>
    );
  }

  if (!stats || stats.total_flows === 0) {
    return (
      <PageContainer title="Dashboard" action={actionButton}>
        <div className="flex h-[60vh] items-center justify-center flex-col gap-5 text-muted-foreground bg-secondary/10 border border-dashed border-border rounded-xl shadow-sm">
          <div className="w-16 h-16 bg-secondary/30 flex items-center justify-center rounded-full text-muted-foreground/50">
            <Activity className="w-8 h-8" />
          </div>
          <p className="text-lg font-medium text-foreground">No network analysis available yet.</p>
          <p className="text-sm max-w-sm text-center mb-2">Upload a network packet capture file (.pcap) to start analyzing traffic patterns and security threats.</p>
          <Link to="/app/analyze" className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 hover:shadow-md transition-all duration-200">
            Upload PCAP
          </Link>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer title="Dashboard" action={actionButton}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Flows" 
          value={stats.total_flows} 
          icon={Activity} 
          valueColorClass="text-primary"
        />
        <StatCard 
          title="Normal Flows" 
          value={stats.normal_flows} 
          icon={CheckCircle} 
          valueColorClass="text-success"
        />
        <StatCard 
          title="Anomalous Flows" 
          value={stats.anomalous_flows} 
          icon={Zap} 
          valueColorClass="text-warning"
        />
        <StatCard 
          title="Security Alerts" 
          value={stats.total_alerts} 
          icon={AlertTriangle} 
          valueColorClass="text-destructive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-6">Traffic Activity (Top Protocols)</h3>
          <div className="h-[250px]">
            <TrafficChart 
              data={Object.entries(stats.protocol_distribution || {})
                .map(([name, value]) => ({ name, value }))
                .sort((a, b) => b.value - a.value)
                .slice(0, 5)} 
            />
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-6">Protocol Distribution</h3>
          <div className="h-[250px]">
            <ProtocolChart data={stats.protocol_distribution || {}} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-6 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-destructive" />
            Top Threats
          </h3>
          <div className="h-[250px]">
            <ThreatChart data={stats.threat_distribution || {}} />
          </div>
        </div>
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-0 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border flex items-center justify-between bg-secondary/10">
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">Recent Alerts</h3>
            <Link to="/app/alerts" className="text-xs font-semibold text-primary hover:text-primary-foreground hover:bg-primary/20 px-3 py-1.5 rounded-md transition-colors">
              View All Alerts
            </Link>
          </div>
          <div className="flex-1 overflow-auto">
            <RecentAlerts alerts={alertsData?.items || []} />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
