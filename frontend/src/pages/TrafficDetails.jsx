import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { trafficAPI } from '../services/api';
import { PageContainer } from '../components/layout/PageContainer';
import { formatTimeOnly, formatNumber, formatBytes } from '../utils/formatters';
import { ArrowLeft, Activity, ShieldAlert, Cpu } from 'lucide-react';

export default function TrafficDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loadDetails = async () => {
      try {
        setLoading(true);
        const result = await trafficAPI.getTrafficDetails(id);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || 'Failed to load traffic details');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    if (id) loadDetails();
    return () => { isMounted = false; };
  }, [id]);

  if (loading) {
    return (
      <PageContainer title="Traffic Details">
        <div className="flex h-[60vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageContainer>
    );
  }

  if (error || !data) {
    return (
      <PageContainer title="Traffic Details">
        <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl flex items-center gap-2 text-sm shadow-sm">
          <ShieldAlert className="w-5 h-5" />
          {error || 'Record not found.'}
        </div>
        <Link to="/app/traffic" className="mt-4 inline-flex items-center gap-2 text-primary hover:text-primary-foreground font-medium text-sm transition-colors hover:bg-primary/20 px-3 py-1.5 rounded-md">
          <ArrowLeft className="w-4 h-4" /> Back to Traffic
        </Link>
      </PageContainer>
    );
  }

  return (
    <PageContainer 
      title={`Flow Record: ${data.flow_id || id}`}
      action={
        <Link to="/app/traffic" className="flex items-center gap-2 px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors shadow-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 page-transition-enter">
        
        {/* Flow Information */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-5 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Flow Information
          </h3>
          <dl className="space-y-5 text-sm">
            <div className="p-3 bg-secondary/10 rounded-lg border border-border">
              <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Timestamp</dt>
              <dd className="font-mono text-sm text-foreground">{formatTimeOnly(data.timestamp)}</dd>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg border border-border">
              <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Source</dt>
              <dd className="font-mono text-[13px] text-foreground">{data.source_ip}{data.source_port ? `:${data.source_port}` : ''}</dd>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg border border-border">
              <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Destination</dt>
              <dd className="font-mono text-[13px] text-foreground">{data.destination_ip}{data.destination_port ? `:${data.destination_port}` : ''}</dd>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg border border-border">
              <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Protocol</dt>
              <dd className="font-semibold text-sm text-foreground">{data.protocol}</dd>
            </div>
          </dl>
        </div>

        {/* Traffic Metrics */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-5 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Traffic Metrics
          </h3>
          <dl className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg border border-border">
                <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Packets</dt>
                <dd className="font-mono text-sm text-foreground">{formatNumber(data.packet_count)}</dd>
              </div>
              <div className="p-3 bg-secondary/10 rounded-lg border border-border">
                <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Bytes</dt>
                <dd className="font-mono text-sm text-foreground">{formatBytes(data.total_bytes)}</dd>
              </div>
            </div>
            <div className="p-3 bg-secondary/10 rounded-lg border border-border">
              <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Duration</dt>
              <dd className="font-mono text-sm text-foreground">{data.flow_duration.toFixed(4)}s</dd>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg border border-border">
                <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Packets/sec</dt>
                <dd className="font-mono text-sm text-foreground">{formatNumber(data.packets_per_second)}</dd>
              </div>
              <div className="p-3 bg-secondary/10 rounded-lg border border-border">
                <dt className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Bytes/sec</dt>
                <dd className="font-mono text-sm text-foreground">{formatBytes(data.bytes_per_second)}</dd>
              </div>
            </div>
          </dl>
        </div>

        {/* ML Analysis */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-5 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-primary" /> ML Analysis
          </h3>
          
          <div className="flex flex-col items-center justify-center h-[calc(100%-2rem)] text-center p-4 bg-secondary/5 rounded-xl border border-border">
            <div className={`mb-6 w-24 h-24 rounded-full flex items-center justify-center ring-4 shadow-sm ${
              data.prediction === 'ANOMALY' ? 'bg-destructive/10 text-destructive ring-destructive/10' : 'bg-success/10 text-success ring-success/10'
            }`}>
              {data.prediction === 'ANOMALY' ? <ShieldAlert className="w-12 h-12" /> : <Activity className="w-12 h-12" />}
            </div>
            <h4 className={`text-2xl font-black uppercase tracking-widest ${
              data.prediction === 'ANOMALY' ? 'text-destructive' : 'text-success'
            }`}>
              {data.prediction}
            </h4>
            
            <div className="mt-8 w-full">
              <div className="flex justify-between text-[11px] uppercase font-bold tracking-widest text-muted-foreground mb-2">
                <span>Anomaly Score</span>
                <span className="font-mono bg-secondary/50 px-1.5 py-0.5 rounded text-foreground">{data.anomaly_score.toFixed(4)}</span>
              </div>
              <div className="h-2 bg-secondary/50 rounded-full overflow-hidden w-full border border-border/50">
                <div 
                  className={`h-full transition-all duration-1000 ${data.anomaly_score > 0 ? 'bg-destructive' : 'bg-success'}`}
                  style={{ width: `${Math.min(100, Math.max(0, (data.anomaly_score + 1) * 50))}%` }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </PageContainer>
  );
}
