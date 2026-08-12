import { Link } from 'react-router-dom';
import { formatTimeOnly } from '../../utils/formatters';

const severityColors = {
  HIGH: 'bg-destructive/10 text-destructive border border-destructive/20',
  MEDIUM: 'bg-warning/10 text-warning border border-warning/20',
  LOW: 'bg-success/10 text-success border border-success/20'
};

export function RecentAlerts({ alerts = [] }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-muted-foreground bg-secondary/10 rounded-xl border border-dashed border-border">
        <span className="text-sm font-medium">No recent alerts detected.</span>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs uppercase bg-muted/30 text-muted-foreground tracking-wider">
          <tr>
            <th className="px-4 py-3 rounded-tl-xl font-medium">Severity</th>
            <th className="px-4 py-3 font-medium">Threat</th>
            <th className="px-4 py-3 font-medium">Source</th>
            <th className="px-4 py-3 font-medium">Risk</th>
            <th className="px-4 py-3 font-medium">Time</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 rounded-tr-xl font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {alerts.map((alert) => (
            <tr key={alert.id} className="hover:bg-secondary/50 transition-colors duration-200 group bg-card">
              <td className="px-4 py-3.5">
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full tracking-wide ${severityColors[alert.severity] || 'bg-secondary text-secondary-foreground border-border'}`}>
                  {alert.severity}
                </span>
              </td>
              <td className="px-4 py-3.5 font-medium text-foreground">{alert.alert_type}</td>
              <td className="px-4 py-3.5 font-mono text-[13px] text-muted-foreground">{alert.source_ip}</td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-semibold w-6">{alert.risk_score}</span>
                  <div className="w-20 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        alert.risk_level === 'CRITICAL' || alert.risk_level === 'HIGH' ? 'bg-destructive' 
                        : alert.risk_level === 'MEDIUM' ? 'bg-warning' 
                        : 'bg-success'
                      }`} 
                      style={{ width: `${alert.risk_score}%` }}
                    />
                  </div>
                </div>
              </td>
              <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">{formatTimeOnly(alert.timestamp)}</td>
              <td className="px-4 py-3.5">
                <span className="px-2 py-0.5 bg-secondary/50 text-muted-foreground rounded text-[11px] font-semibold border border-border uppercase">
                  {alert.status}
                </span>
              </td>
              <td className="px-4 py-3.5 text-right">
                <Link to={`/app/alerts/${alert.id}`} className="text-primary hover:text-primary-foreground font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary transition-all duration-200 inline-block">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
