import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { analysisAPI } from '../services/api';
import { formatNumber } from '../utils/formatters';
import { UploadCloud, File, AlertCircle, CheckCircle, Loader2, Network, ChevronDown } from 'lucide-react';

export default function Analyze() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, uploading, analyzing, completed, error
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [showDetails, setShowDetails] = useState(true);
  
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setErrorMsg('');
    const ext = selectedFile.name.split('.').pop().toLowerCase();
    if (ext !== 'pcap' && ext !== 'pcapng') {
      setErrorMsg('Invalid file type. Only .pcap and .pcapng files are allowed.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
    setStatus('idle');
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    setErrorMsg('');
    
    try {
      const response = await analysisAPI.uploadPcap(file, (progressEvent) => {
        if (progressEvent.loaded === progressEvent.total) {
          setStatus('analyzing');
        }
      });
      
      if (response.status === 'COMPLETED') {
        setResult(response);
        setStatus('completed');
      } else {
        pollAnalysis(response.analysis_id);
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.response?.data?.detail || 'Analysis failed. Please try again.');
    }
  };

  const pollAnalysis = (analysisId) => {
    const maxRetries = 60; // 5 minutes with 5s polling interval
    let retries = 0;
    
    const interval = setInterval(async () => {
      try {
        const result = await analysisAPI.getDetails(analysisId);
        if (result.status === 'COMPLETED') {
          clearInterval(interval);
          setResult(result);
          setStatus('completed');
        } else if (result.status === 'FAILED') {
          clearInterval(interval);
          setStatus('error');
          setErrorMsg(result.error_message || 'Analysis failed during processing.');
        } else {
          // STILL PROCESSING
          retries++;
          if (retries >= maxRetries) {
            clearInterval(interval);
            setStatus('error');
            setErrorMsg('Analysis is taking longer than expected. You can check the analysis history for its current status.');
          }
        }
      } catch (err) {
        clearInterval(interval);
        setStatus('error');
        setErrorMsg(err.response?.data?.detail || 'Failed to check analysis status.');
      }
    }, 5000);
  };

  const resetState = () => {
    setFile(null);
    setStatus('idle');
    setResult(null);
    setErrorMsg('');
  };

  return (
    <PageContainer title="Analyze PCAP">
      <div className="max-w-3xl mx-auto mt-6 page-transition-enter">
        
        {status === 'idle' || status === 'error' ? (
          <div className="bg-card border border-border rounded-xl p-8 shadow-sm text-center relative overflow-hidden">
            <h2 className="text-xl font-bold mb-2 text-foreground">Upload Network Capture</h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-lg mx-auto">
              Securely analyze PCAP files using ML-assisted anomaly detection and rule-based threat identification.
            </p>
            
            <div 
              className={`border-2 border-dashed rounded-xl p-16 transition-all duration-300 flex flex-col items-center justify-center ${
                dragActive ? 'border-primary bg-primary/5 scale-[1.01]' : 'border-border hover:border-primary/50 bg-secondary/10'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input 
                ref={inputRef} 
                type="file" 
                accept=".pcap,.pcapng" 
                onChange={handleChange} 
                className="hidden" 
              />
              
              {!file ? (
                <div className="flex flex-col items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 ring-4 ring-primary/5">
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <div>
                    <button 
                      onClick={() => inputRef.current?.click()} 
                      className="font-semibold text-primary hover:text-primary-foreground hover:bg-primary/20 px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      Browse files
                    </button>
                    <span className="text-muted-foreground ml-2">or drag and drop</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
                    <span>.pcap</span>
                    <span>•</span>
                    <span>.pcapng</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary ring-4 ring-primary/5">
                    <File className="w-8 h-8" />
                  </div>
                  <div className="font-semibold text-lg">{file.name}</div>
                  <p className="text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full border border-border font-mono">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                  <button 
                    onClick={() => setFile(null)} 
                    className="text-xs text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-md mt-4 transition-colors font-medium border border-transparent hover:border-destructive/20"
                  >
                    Remove file
                  </button>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg flex items-start gap-3 text-sm text-left shadow-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="font-semibold">Analysis Error</span>
                  <span className="text-destructive/90">{errorMsg}</span>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <button 
                onClick={handleUpload} 
                disabled={!file}
                className="w-full sm:w-auto px-12 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:shadow-none flex items-center justify-center gap-2"
              >
                Start Analysis
              </button>
            </div>
          </div>
        ) : status === 'uploading' || status === 'analyzing' ? (
          <div className="bg-card border border-border rounded-xl p-12 shadow-sm text-center flex flex-col items-center justify-center min-h-[450px]">
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-pulse"></div>
              <div className="w-24 h-24 bg-card border border-primary/40 rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(0,255,200,0.15)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-50"></div>
                <Network className="w-12 h-12 text-primary animate-pulse transform hover:scale-110 transition-transform duration-300" />
              </div>
              <svg className="absolute inset-[-8px] w-[calc(100%+16px)] h-[calc(100%+16px)] -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
                <circle className="text-secondary stroke-current opacity-40" strokeWidth="2" cx="50" cy="50" r="48" fill="transparent"></circle>
                <circle className="text-primary stroke-current animate-[spin_1.5s_cubic-bezier(0.4,0,0.2,1)_infinite]" strokeWidth="3" strokeLinecap="round" cx="50" cy="50" r="48" fill="transparent" strokeDasharray="301.59" strokeDashoffset="220"></circle>
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold mb-3 tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              {status === 'uploading' ? 'Uploading Capture...' : 'Analyzing Traffic...'}
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              {status === 'uploading' 
                ? 'Transferring PCAP data to the processing engine.' 
                : 'Extracting flows and running ML anomaly detection. This may take a moment depending on the capture size.'}
            </p>
            
            <div className="mt-8 w-full max-w-xs">
              <button 
                onClick={() => setShowDetails(!showDetails)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-all flex items-center justify-center w-full gap-2 mb-2 bg-secondary/10 hover:bg-secondary/30 py-2.5 rounded-lg border border-border/50 hover:border-border"
              >
                {showDetails ? 'Hide Progress Details' : 'View Progress Details'}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] ${showDetails ? 'rotate-180 text-primary' : ''}`} />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  showDetails ? 'max-h-48 opacity-100 transform translate-y-0 scale-100' : 'max-h-0 opacity-0 transform -translate-y-2 scale-95'
                }`}
              >
                <div className="space-y-4 text-xs font-mono text-left text-muted-foreground/70 mt-3 p-4 bg-black/20 rounded-xl border border-white/5 shadow-inner">
                  <div className="flex items-center gap-3 transition-colors hover:text-foreground">
                    <CheckCircle className="w-4 h-4 text-success" /> 
                    <span>Validating packet structure</span>
                  </div>
                  <div className={`flex items-center gap-3 transition-colors ${status === 'uploading' ? 'text-primary' : 'hover:text-foreground'}`}>
                    {status === 'uploading' ? (
                      <div className="relative">
                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        <div className="absolute inset-0 bg-primary/20 blur-sm rounded-full"></div>
                      </div>
                    ) : (
                      <CheckCircle className="w-4 h-4 text-success" />
                    )} 
                    <span className={status === 'uploading' ? 'animate-pulse' : ''}>Transferring file</span>
                  </div>
                  <div className={`flex items-center gap-3 transition-colors ${status === 'analyzing' ? 'text-primary' : 'hover:text-foreground'}`}>
                    {status === 'analyzing' ? (
                      <div className="relative">
                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        <div className="absolute inset-0 bg-primary/20 blur-sm rounded-full"></div>
                      </div>
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/20" />
                    )} 
                    <span className={status === 'analyzing' ? 'animate-pulse' : ''}>Extracting bi-directional flows</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : status === 'completed' && result ? (
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-md">
            <div className="p-8 border-b border-border bg-secondary/10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-success/20 text-success flex items-center justify-center mb-4 ring-4 ring-success/10">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-1">Analysis Complete</h2>
              <p className="text-muted-foreground text-sm font-mono bg-secondary/50 px-3 py-1 rounded-full border border-border mt-2">Session ID: {result.analysis_id}</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-5 bg-card rounded-xl border border-border text-center shadow-sm hover:border-primary/30 transition-colors group">
                  <div className="text-xs text-muted-foreground mb-2 uppercase tracking-widest font-semibold group-hover:text-primary transition-colors">Total Flows</div>
                  <div className="text-3xl font-bold">{formatNumber(result.total_flows)}</div>
                </div>
                <div className="p-5 bg-success/5 rounded-xl border border-success/20 text-center shadow-sm">
                  <div className="text-xs text-success/80 mb-2 uppercase tracking-widest font-semibold">Normal</div>
                  <div className="text-3xl font-bold text-success">{formatNumber(result.normal_flows)}</div>
                </div>
                <div className="p-5 bg-warning/5 rounded-xl border border-warning/20 text-center shadow-sm">
                  <div className="text-xs text-warning/80 mb-2 uppercase tracking-widest font-semibold">Anomalies</div>
                  <div className="text-3xl font-bold text-warning">{formatNumber(result.anomalous_flows)}</div>
                </div>
                <div className="p-5 bg-destructive/5 rounded-xl border border-destructive/20 text-center shadow-sm">
                  <div className="text-xs text-destructive/80 mb-2 uppercase tracking-widest font-semibold">Alerts</div>
                  <div className="text-3xl font-bold text-destructive">{formatNumber(result.alert_count)}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button onClick={resetState} className="flex-1 py-3 text-center bg-secondary text-foreground rounded-lg text-sm font-semibold hover:bg-secondary/80 border border-border transition-colors">
                  Upload Another
                </button>
                <Link to="/app/traffic" className="flex-1 py-3 text-center bg-secondary text-foreground rounded-lg text-sm font-semibold hover:bg-secondary/80 border border-border transition-colors">
                  View Traffic
                </Link>
                <Link to="/app/alerts" className="flex-1 py-3 text-center bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 shadow-sm hover:shadow transition-all">
                  Review Alerts
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </PageContainer>
  );
}
