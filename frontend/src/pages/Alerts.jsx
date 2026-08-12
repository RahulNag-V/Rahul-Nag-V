import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { useAlerts } from '../hooks/useAlerts';
import { formatTimeOnly, formatNumber } from '../utils/formatters';
import { Search, Filter, ChevronLeft, ChevronRight, ShieldAlert } from 'lucide-react';

const severityColors = {
  HIGH: 'bg-destructive/10 text-destructive border border-destructive/20',
  MEDIUM: 'bg-warning/10 text-warning border border-warning/20',
  LOW: 'bg-success/10 text-success border border-success/20'
};

import { useSearchParams } from 'react-router-dom';

export default function Alerts() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [filterInput, setFilterInput] = useState({
    severity: '',
    status: '',
    alert_type: ''
  });
  
  const { data, loading, error, params, updateParams } = useAlerts({ page: 1, page_size: 50, analysis_session_id: sessionId });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilterInput(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = (e) => {
    e.preventDefault();
    const activeFilters = Object.fromEntries(
      Object.entries(filterInput).filter(([_, v]) => v.trim() !== '')
    );
    updateParams({ ...activeFilters, page: 1 });
  };

  const clearFilters = () => {
    setFilterInput({ severity: '', status: '', alert_type: '' });
    updateParams({ severity: undefined, status: undefined, alert_type: undefined, page: 1 });
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= Math.ceil(data.total / data.page_size)) {
      updateParams({ page: newPage });
    }
  };

  const totalPages = data ? Math.ceil(data.total / data.page_size) : 0;

  return (
    <PageContainer title="Security Alerts">
      <div className="bg-card border border-border rounded-lg shadow-sm mb-6 overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/30">
          <form onSubmit={applyFilters} className="flex flex-wrap gap-4 items-end">
            <div className="w-32">
              <label className="block text-xs text-muted-foreground mb-1">Severity</label>
              <select 
                name="severity"
                value={filterInput.severity}
                onChange={handleFilterChange}
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">All</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            <div className="w-32">
              <label className="block text-xs text-muted-foreground mb-1">Status</label>
              <select 
                name="status"
                value={filterInput.status}
                onChange={handleFilterChange}
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">All</option>
                <option value="OPEN">Open</option>
                <option value="REVIEWED">Reviewed</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs text-muted-foreground mb-1">Alert Type</label>
              <input 
                type="text" 
                name="alert_type"
                value={filterInput.alert_type}
                onChange={handleFilterChange}
                placeholder="e.g. Port Scan"
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm hover:bg-primary/90 transition-colors">
                <Search className="w-4 h-4" /> Filter
              </button>
              <button type="button" onClick={clearFilters} className="px-4 py-1.5 bg-secondary text-secondary-foreground rounded-md text-sm hover:bg-secondary/80 transition-colors">
                Clear
              </button>
            </div>
          </form>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-destructive">{error}</div>
          ) : data.items.length === 0 ? (
            <div className="p-16 flex flex-col items-center justify-center text-muted-foreground bg-secondary/10 border border-dashed border-border rounded-xl m-4">
              <ShieldAlert className="w-12 h-12 opacity-50 mb-3 text-muted-foreground" />
              <p className="text-sm font-medium">No security alerts found.</p>
            </div>
          ) : (
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs uppercase bg-muted/30 text-muted-foreground sticky top-0 tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Severity</th>
                  <th className="px-4 py-3 font-medium">Alert Type</th>
                  <th className="px-4 py-3 font-medium">Rule</th>
                  <th className="px-4 py-3 font-medium">Source IP</th>
                  <th className="px-4 py-3 font-medium">Dest IP</th>
                  <th className="px-4 py-3 font-medium">Risk</th>
                  <th className="px-4 py-3 text-center font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.items.map((alert) => (
                  <tr 
                    key={alert.id} 
                    onClick={() => navigate(`/app/alerts/${alert.id}`)}
                    className="hover:bg-secondary/50 transition-colors duration-200 cursor-pointer group bg-card"
                  >
                    <td className="px-4 py-3.5 text-muted-foreground">{formatTimeOnly(alert.timestamp)}</td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full tracking-wide ${severityColors[alert.severity] || 'bg-secondary text-secondary-foreground border border-border'}`}>
                        {alert.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-foreground">{alert.alert_type}</td>
                    <td className="px-4 py-3.5 text-muted-foreground text-xs font-mono">{alert.rule_name}</td>
                    <td className="px-4 py-3.5 font-mono text-[13px] text-muted-foreground">{alert.source_ip}</td>
                    <td className="px-4 py-3.5 font-mono text-[13px] text-muted-foreground">{alert.destination_ip}</td>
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
                    <td className="px-4 py-3.5 text-center">
                      <span className="px-2 py-0.5 bg-secondary/50 text-muted-foreground rounded text-[11px] font-semibold border border-border uppercase">
                        {alert.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {!loading && !error && data.items.length > 0 && (
          <div className="flex items-center justify-between p-4 border-t border-border bg-muted/30">
            <div className="text-sm text-muted-foreground">
              Rows {(data.page - 1) * data.page_size + 1}–{Math.min(data.page * data.page_size, data.total)} of {formatNumber(data.total)}
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handlePageChange(data.page - 1)}
                disabled={data.page === 1}
                className="p-1 rounded-md text-muted-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm px-2">
                {data.page} / {totalPages}
              </span>
              <button 
                onClick={() => handlePageChange(data.page + 1)}
                disabled={data.page >= totalPages}
                className="p-1 rounded-md text-muted-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
