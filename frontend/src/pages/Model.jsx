import { useState, useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { modelAPI } from '../services/api';
import { formatPercentage, formatNumber } from '../utils/formatters';
import { Cpu, Settings, Target, Zap, Hash, BarChart3, ShieldAlert } from 'lucide-react';

export default function Model() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loadDetails = async () => {
      try {
        setLoading(true);
        const result = await modelAPI.getMetrics();
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || 'Failed to load model metrics');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadDetails();
    return () => { isMounted = false; };
  }, []);

  if (loading) {
    return (
      <PageContainer title="ML Model Metrics">
        <div className="flex h-[60vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageContainer>
    );
  }

  if (error || !data) {
    return (
      <PageContainer title="ML Model Metrics">
        <div className="p-16 bg-secondary/10 border border-dashed border-border rounded-xl text-center m-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/30 mb-4 ring-4 ring-secondary/10">
            <Cpu className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold mb-2">Metrics Unavailable</h3>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">
            {error || 'The machine learning model metrics could not be loaded or are not available yet.'}
          </p>
        </div>
      </PageContainer>
    );
  }

  // Handle missing/null metrics specifically, as requested
  const hasMetrics = data.precision !== null && data.recall !== null && data.f1_score !== null;

  return (
    <PageContainer title="ML Model Metrics">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 page-transition-enter">
        
        {/* Model Information */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" /> Model Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-secondary/5 rounded-lg border border-border">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Model Type</div>
                <div className="text-lg font-black tracking-wide text-foreground">{data.model_name || 'Isolation Forest'}</div>
                <div className="text-xs font-medium text-muted-foreground mt-1 bg-secondary/30 px-2 py-0.5 rounded-md inline-block">
                  {data.model_type || 'Unsupervised Anomaly Detection'}
                </div>
              </div>
              <div className="p-4 bg-secondary/5 rounded-lg border border-border">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Purpose</div>
                <div className="text-sm font-medium leading-relaxed text-muted-foreground">
                  Network traffic anomaly detection identifying deviations from learned normal behavior.
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <Hash className="w-3.5 h-3.5" /> Configured Features
              </div>
              <div className="flex flex-wrap gap-2">
                {data.features && data.features.length > 0 ? (
                  data.features.map((feature, i) => (
                    <span key={i} className="px-2.5 py-1.5 bg-secondary/20 text-muted-foreground font-mono font-medium rounded-md text-[11px] border border-border/50 uppercase tracking-wider">
                      {feature}
                    </span>
                  ))
                ) : (
                  <span className="text-[11px] text-muted-foreground italic font-medium">No feature list available</span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" /> Performance Metrics
            </h3>
            
            {!hasMetrics ? (
              <div className="p-8 text-center bg-secondary/10 rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground">
                Metrics unavailable. The model may not have been evaluated yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-secondary/5 border border-border rounded-xl text-center relative overflow-hidden group hover:border-primary/50 transition-colors shadow-sm">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-110 transition-transform" />
                  <Target className="w-8 h-8 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-black">{formatPercentage(data.precision)}</div>
                  <div className="text-[10px] font-bold text-muted-foreground mt-2 uppercase tracking-widest">Precision</div>
                </div>
                <div className="p-6 bg-secondary/5 border border-border rounded-xl text-center relative overflow-hidden group hover:border-warning/50 transition-colors shadow-sm">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-warning/5 rounded-full group-hover:scale-110 transition-transform" />
                  <Zap className="w-8 h-8 text-warning mx-auto mb-4" />
                  <div className="text-3xl font-black">{formatPercentage(data.recall)}</div>
                  <div className="text-[10px] font-bold text-muted-foreground mt-2 uppercase tracking-widest">Recall</div>
                </div>
                <div className="p-6 bg-secondary/5 border border-border rounded-xl text-center relative overflow-hidden group hover:border-success/50 transition-colors shadow-sm">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-success/5 rounded-full group-hover:scale-110 transition-transform" />
                  <ShieldAlert className="w-8 h-8 text-success mx-auto mb-4" />
                  <div className="text-3xl font-black">{formatPercentage(data.f1_score)}</div>
                  <div className="text-[10px] font-bold text-muted-foreground mt-2 uppercase tracking-widest">F1 Score</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Confusion Matrix Sidebar */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm h-fit">
          <h3 className="text-[11px] font-bold uppercase tracking-widest mb-6 text-muted-foreground">Confusion Matrix</h3>
          
          {!data.confusion_matrix || Object.keys(data.confusion_matrix).length === 0 ? (
            <div className="p-8 text-center text-sm font-medium text-muted-foreground bg-secondary/10 rounded-xl border border-dashed border-border">
              Confusion matrix unavailable
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-success/5 border border-success/20 rounded-xl text-center shadow-sm">
                  <div className="text-[10px] text-muted-foreground font-bold mb-1 uppercase tracking-widest">True Negative</div>
                  <div className="text-3xl font-black text-success">{formatNumber(data.confusion_matrix.tn)}</div>
                </div>
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-xl text-center shadow-sm">
                  <div className="text-[10px] text-muted-foreground font-bold mb-1 uppercase tracking-widest">False Positive</div>
                  <div className="text-3xl font-black text-destructive">{formatNumber(data.confusion_matrix.fp)}</div>
                </div>
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-xl text-center shadow-sm">
                  <div className="text-[10px] text-muted-foreground font-bold mb-1 uppercase tracking-widest">False Negative</div>
                  <div className="text-3xl font-black text-warning">{formatNumber(data.confusion_matrix.fn)}</div>
                </div>
                <div className="p-4 bg-success/5 border border-success/20 rounded-xl text-center shadow-sm">
                  <div className="text-[10px] text-muted-foreground font-bold mb-1 uppercase tracking-widest">True Positive</div>
                  <div className="text-3xl font-black text-success">{formatNumber(data.confusion_matrix.tp)}</div>
                </div>
              </div>
              
              <div className="p-3 bg-secondary/10 rounded-lg border border-dashed border-border text-[11px] font-medium text-muted-foreground text-center">
                * Note: Unsupervised models evaluate anomalies against labeled validation datasets to generate these metrics.
              </div>
            </div>
          )}
        </div>
        
      </div>
    </PageContainer>
  );
}
