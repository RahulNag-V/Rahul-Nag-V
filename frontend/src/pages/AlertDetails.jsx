import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { alertsAPI } from '../services/api';
import { PageContainer } from '../components/layout/PageContainer';
import { formatTimeOnly } from '../utils/formatters';
import { ArrowLeft, ShieldAlert, Check, X, AlertTriangle, Info } from 'lucide-react';

const severityColors = {
  HIGH: 'bg-destructive/10 text-destructive border border-destructive/20',
  MEDIUM: 'bg-warning/10 text-warning border border-warning/20',
  LOW: 'bg-success/10 text-success border border-success/20'
};

export default function AlertDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    let isMounted = true;
    const loadDetails = async () => {
      try {
        setLoading(true);
        const result = await alertsAPI.getAlertDetails(id);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || 'Failed to load alert details');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    if (id) loadDetails();
    return () => { isMounted = false; };
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    try {
      setStatusUpdating(true);
      setStatusMessage({ type: '', text: '' });
      await alertsAPI.updateStatus(id, newStatus);
      setData(prev => ({ ...prev, status: newStatus }));
      setStatusMessage({ type: 'success', text: `Status successfully updated to ${newStatus}` });
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.response?.data?.detail || 'Failed to update status' });
    } finally {
      setStatusUpdating(false);
    }
  };

  if (loading) {
    return (
      <PageContainer title="Alert Details">
        <div className="flex h-[60vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageContainer>
    );
  }

  if (error || !data) {
    return (
      <PageContainer title="Alert Details">
        <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl flex items-center gap-2 text-sm shadow-sm">
          <AlertTriangle className="w-5 h-5" />
          {error || 'Alert not found.'}
        </div>
        <Link to="/app/alerts" className="mt-4 inline-flex items-center gap-2 text-primary hover:text-primary-foreground font-medium text-sm transition-colors hover:bg-primary/20 px-3 py-1.5 rounded-md">
          <ArrowLeft className="w-4 h-4" /> Back to Alerts
        </Link>
      </PageContainer>
    );
  }

  return (
    <PageContainer 
      title={`Alert: ${data.alert_type}`}
      action={
        <Link to="/app/alerts" className="flex items-center gap-2 px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors shadow-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 page-transition-enter">
        
        {/* Main Alert Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ring-4 ${
                  data.severity === 'HIGH' ? 'bg-destructive/10 text-destructive ring-destructive/5' :
                  data.severity === 'MEDIUM' ? 'bg-warning/10 text-warning ring-warning/5' :
                  'bg-success/10 text-success ring-success/5'
                }`}>
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{data.alert_type}</h3>
                  <div className="flex items-center gap-3 mt-1.5 text-sm">
                    <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full tracking-wide uppercase ${severityColors[data.severity] || 'bg-secondary text-secondary-foreground border border-border'}`}>
                      {data.severity} SEVERITY
                    </span>
                    <span className="text-muted-foreground font-mono text-xs">{formatTimeOnly(data.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6 p-5 bg-secondary/10 rounded-lg border border-border">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-foreground">
                <Info className="w-4 h-4 text-primary" /> Description
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {data.description}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-card border border-border rounded-lg shadow-sm">
                <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Source IP</span>
                <span className="font-mono text-[13px]">{data.source_ip}</span>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg shadow-sm">
                <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Destination IP</span>
                <span className="font-mono text-[13px]">{data.destination_ip}</span>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg shadow-sm">
                <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Rule Triggered</span>
                <span className="text-[13px] font-medium text-muted-foreground">{data.rule_name}</span>
              </div>
            </div>
            
            {data.traffic_id && (
              <div className="mt-4 pt-4 border-t border-border">
                <Link to={`/traffic/${data.traffic_id}`} className="text-sm font-medium text-primary hover:text-primary-foreground hover:bg-primary px-3 py-1.5 rounded-md transition-colors inline-flex items-center gap-1.5">
                  View Associated Traffic Record <ArrowLeft className="w-3 h-3 rotate-180" />
                </Link>
              </div>
            )}
          </div>

          {/* Evidence */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wide mb-4 flex items-center gap-2 text-muted-foreground">
              <AlertTriangle className="w-4 h-4 text-warning" /> Supporting Evidence
            </h3>
            {data.evidence && data.evidence.length > 0 ? (
              <ul className="space-y-2">
                {data.evidence.map((ev, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm p-3 rounded-lg bg-secondary/10 border border-border font-mono text-[13px] text-foreground">
                    <span className="text-primary font-bold select-none mt-0.5">•</span> 
                    <span className="leading-relaxed">{ev}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-4 bg-secondary/5 border border-dashed border-border rounded-lg text-sm text-muted-foreground">
                No specific evidence recorded.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Status/Risk */}
        <div className="space-y-6">
          
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wide mb-4 text-muted-foreground">Risk Assessment</h3>
            <div className="flex flex-col items-center justify-center py-4 bg-secondary/5 rounded-lg border border-border">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 drop-shadow-sm" viewBox="0 0 36 36">
                  <path
                    className="text-secondary"
                    strokeDasharray="100, 100"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    stroke="currentColor" strokeWidth="2.5" fill="none"
                  />
                  <path
                    className={
                      data.risk_level === 'CRITICAL' || data.risk_level === 'HIGH' ? 'text-destructive' 
                      : data.risk_level === 'MEDIUM' ? 'text-warning' 
                      : 'text-success'
                    }
                    strokeDasharray={`${data.risk_score}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-bold tracking-tight">{data.risk_score}</span>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mt-0.5">Score</span>
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-sm font-semibold">Level: <span className={
                  data.risk_level === 'CRITICAL' || data.risk_level === 'HIGH' ? 'text-destructive' 
                  : data.risk_level === 'MEDIUM' ? 'text-warning' 
                  : 'text-success'
                }>{data.risk_level}</span></span>
                <div className="text-xs font-medium text-muted-foreground mt-1 bg-secondary/50 px-2 py-0.5 rounded-md inline-block">
                  Confidence: {(data.confidence * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wide mb-4 text-muted-foreground">Status Management</h3>
            
            <div className="mb-6 bg-secondary/5 p-4 rounded-lg border border-border">
              <div className="text-[11px] font-bold uppercase tracking-widest mb-2 text-muted-foreground">Current Status</div>
              <div className="inline-block px-3 py-1 bg-secondary text-foreground rounded-md border border-border font-semibold text-xs tracking-wide">
                {data.status}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-widest mb-2 text-muted-foreground">Update Status</div>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => handleStatusUpdate('OPEN')}
                  disabled={statusUpdating || data.status === 'OPEN'}
                  className="px-4 py-2.5 text-xs font-semibold border border-border rounded-lg hover:bg-secondary disabled:opacity-50 transition-colors text-left shadow-sm bg-card"
                >
                  Mark as Open
                </button>
                <button 
                  onClick={() => handleStatusUpdate('REVIEWED')}
                  disabled={statusUpdating || data.status === 'REVIEWED'}
                  className="px-4 py-2.5 text-xs font-semibold border border-warning/30 text-warning bg-warning/5 hover:bg-warning/10 disabled:opacity-50 transition-colors text-left flex items-center justify-between shadow-sm rounded-lg"
                >
                  Mark as Reviewed
                  {data.status === 'REVIEWED' && <Check className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => handleStatusUpdate('RESOLVED')}
                  disabled={statusUpdating || data.status === 'RESOLVED'}
                  className="px-4 py-2.5 text-xs font-semibold border border-success/30 text-success bg-success/5 hover:bg-success/10 disabled:opacity-50 transition-colors text-left flex items-center justify-between shadow-sm rounded-lg"
                >
                  Mark as Resolved
                  {data.status === 'RESOLVED' && <Check className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {statusMessage.text && (
              <div className={`mt-5 p-3 text-sm rounded-lg flex items-start gap-2 border shadow-sm ${
                statusMessage.type === 'error' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-success/10 text-success border-success/20'
              }`}>
                {statusMessage.type === 'error' ? <X className="w-4 h-4 mt-0.5 shrink-0" /> : <Check className="w-4 h-4 mt-0.5 shrink-0" />}
                <span className="font-medium">{statusMessage.text}</span>
              </div>
            )}

          </div>

        </div>
      </div>
    </PageContainer>
  );
}
