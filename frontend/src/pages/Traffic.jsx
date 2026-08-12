import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { useTraffic } from '../hooks/useTraffic';
import { formatTimeOnly, formatNumber, formatBytes } from '../utils/formatters';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

import { useSearchParams } from 'react-router-dom';

export default function Traffic() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [filterInput, setFilterInput] = useState({
    source_ip: '',
    destination_ip: '',
    protocol: '',
    prediction: ''
  });
  
  const { data, loading, error, params, updateParams } = useTraffic({ page: 1, page_size: 50, analysis_session_id: sessionId });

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
    setFilterInput({ source_ip: '', destination_ip: '', protocol: '', prediction: '' });
    updateParams({ source_ip: undefined, destination_ip: undefined, protocol: undefined, prediction: undefined, page: 1 });
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= Math.ceil(data.total / data.page_size)) {
      updateParams({ page: newPage });
    }
  };

  const totalPages = data ? Math.ceil(data.total / data.page_size) : 0;

  return (
    <PageContainer title="Traffic Explorer">
      <div className="bg-card border border-border rounded-lg shadow-sm mb-6 overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/30">
          <form onSubmit={applyFilters} className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs text-muted-foreground mb-1">Source IP</label>
              <input 
                type="text" 
                name="source_ip"
                value={filterInput.source_ip}
                onChange={handleFilterChange}
                placeholder="e.g. 192.168.1.1"
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs text-muted-foreground mb-1">Destination IP</label>
              <input 
                type="text" 
                name="destination_ip"
                value={filterInput.destination_ip}
                onChange={handleFilterChange}
                placeholder="e.g. 10.0.0.1"
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="w-32">
              <label className="block text-xs text-muted-foreground mb-1">Protocol</label>
              <select 
                name="protocol"
                value={filterInput.protocol}
                onChange={handleFilterChange}
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">All</option>
                <option value="TCP">TCP</option>
                <option value="UDP">UDP</option>
                <option value="ICMP">ICMP</option>
              </select>
            </div>
            <div className="w-32">
              <label className="block text-xs text-muted-foreground mb-1">Prediction</label>
              <select 
                name="prediction"
                value={filterInput.prediction}
                onChange={handleFilterChange}
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">All</option>
                <option value="NORMAL">Normal</option>
                <option value="ANOMALY">Anomaly</option>
              </select>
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
            <div className="flex justify-center items-center h-[60vh]">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-destructive">{error}</div>
          ) : data.items.length === 0 ? (
            <div className="p-16 flex flex-col items-center justify-center text-muted-foreground bg-secondary/10 border border-dashed border-border rounded-xl m-4">
              <Filter className="w-12 h-12 opacity-50 mb-3 text-muted-foreground" />
              <p className="text-sm font-medium">No traffic records found.</p>
            </div>
          ) : (
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs uppercase bg-muted/30 text-muted-foreground sticky top-0 tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Source IP</th>
                  <th className="px-4 py-3 font-medium">Dest IP</th>
                  <th className="px-4 py-3 font-medium">Proto</th>
                  <th className="px-4 py-3 text-right font-medium">Packets</th>
                  <th className="px-4 py-3 text-right font-medium">Bytes</th>
                  <th className="px-4 py-3 text-center font-medium">Prediction</th>
                  <th className="px-4 py-3 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.items.map((record) => (
                  <tr 
                    key={record.id} 
                    onClick={() => navigate(`/app/traffic/${record.id}`)}
                    className="hover:bg-secondary/50 transition-colors duration-200 cursor-pointer group bg-card"
                  >
                    <td className="px-4 py-3.5 text-muted-foreground">{formatTimeOnly(record.timestamp)}</td>
                    <td className="px-4 py-3.5 font-mono text-[13px] text-foreground">{record.source_ip}</td>
                    <td className="px-4 py-3.5 font-mono text-[13px] text-foreground">{record.destination_ip}</td>
                    <td className="px-4 py-3.5 text-muted-foreground font-medium">{record.protocol}</td>
                    <td className="px-4 py-3.5 text-right font-mono">{formatNumber(record.packet_count)}</td>
                    <td className="px-4 py-3.5 text-right font-mono">{formatBytes(record.total_bytes)}</td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full tracking-wide uppercase ${
                        record.prediction === 'ANOMALY' 
                          ? 'bg-warning/10 text-warning border border-warning/20' 
                          : 'bg-success/10 text-success border border-success/20'
                      }`}>
                        {record.prediction}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-muted-foreground">
                      {record.anomaly_score.toFixed(2)}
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
