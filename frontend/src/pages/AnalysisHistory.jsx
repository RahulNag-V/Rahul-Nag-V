import { Link, useNavigate } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { useAnalysisHistory } from '../hooks/useAnalysis';
import { formatTimeOnly, formatDate, formatNumber } from '../utils/formatters';
import { Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function AnalysisHistory() {
  const navigate = useNavigate();
  const { data, loading, error } = useAnalysisHistory();

  return (
    <PageContainer title="Analysis History">
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden min-h-[400px] page-transition-enter">
        {loading ? (
          <div className="flex h-[60vh] items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-destructive">{error}</div>
        ) : !data || data.length === 0 ? (
          <div className="flex h-[60vh] flex-col items-center justify-center text-muted-foreground gap-4 bg-secondary/10 m-4 rounded-xl border border-dashed border-border">
            <Clock className="w-12 h-12 opacity-50" />
            <p className="text-sm font-medium">No analysis history found.</p>
            <Link to="/app/analyze" className="px-5 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
              Analyze a PCAP
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs uppercase bg-muted/30 text-muted-foreground sticky top-0 tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Filename</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 text-center font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Flows</th>
                  <th className="px-4 py-3 text-right font-medium">Normal</th>
                  <th className="px-4 py-3 text-right font-medium">Anomalies</th>
                  <th className="px-4 py-3 text-right font-medium">Alerts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.map((session) => (
                  <tr 
                    key={session.analysis_id} 
                    onClick={() => {
                      navigate(`/app/dashboard?session_id=${session.analysis_id}`);
                    }}
                    className="hover:bg-secondary/50 transition-colors duration-200 cursor-pointer group bg-card"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">{session.analysis_id}</td>
                    <td className="px-4 py-3.5 font-medium text-foreground truncate max-w-[200px]" title={session.filename}>
                      {session.filename}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">{formatDate(session.created_at)}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-center">
                        {session.status === 'COMPLETED' ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold bg-success/10 text-success border border-success/20 uppercase tracking-wide">
                            <CheckCircle className="w-3 h-3" /> Completed
                          </span>
                        ) : session.status === 'FAILED' ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold bg-destructive/10 text-destructive border border-destructive/20 uppercase tracking-wide">
                            <XCircle className="w-3 h-3" /> Failed
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold bg-warning/10 text-warning border border-warning/20 uppercase tracking-wide">
                            <Loader2 className="w-3 h-3 animate-spin" /> {session.status}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-foreground">{formatNumber(session.total_flows)}</td>
                    <td className="px-4 py-3.5 text-right font-semibold text-success/80">{formatNumber(session.normal_flows)}</td>
                    <td className="px-4 py-3.5 text-right font-semibold text-warning">{formatNumber(session.anomalous_flows)}</td>
                    <td className="px-4 py-3.5 text-right font-bold text-destructive">{formatNumber(session.alert_count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
