
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ServerCard from './components/ServerCard';
import StatChart from './components/StatChart';
import SupportChat from './components/SupportChat';
import { Server, DataPoint, ConnectionStatus } from './types';
import { MOCK_SERVERS, INITIAL_DATA_POINTS } from './constants';

const App: React.FC = () => {
  const [selectedServer, setSelectedServer] = useState<Server>(MOCK_SERVERS[0]);
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [trafficData, setTrafficData] = useState<DataPoint[]>(INITIAL_DATA_POINTS);
  const [connectionTime, setConnectionTime] = useState(0);

  // Update real-time traffic data
  useEffect(() => {
    if (status !== ConnectionStatus.CONNECTED) return;

    const interval = setInterval(() => {
      setTrafficData(prev => {
        const newData = [...prev.slice(1)];
        const lastTime = parseInt(prev[prev.length - 1].time) + 5;
        newData.push({
          time: `${lastTime}s`,
          download: Math.floor(Math.random() * 100),
          upload: Math.floor(Math.random() * 20)
        });
        return newData;
      });
      setConnectionTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);

  const toggleConnection = useCallback(() => {
    if (status === ConnectionStatus.DISCONNECTED) {
      setStatus(ConnectionStatus.CONNECTING);
      setTimeout(() => {
        setStatus(ConnectionStatus.CONNECTED);
        setConnectionTime(0);
      }, 2000);
    } else {
      setStatus(ConnectionStatus.DISCONNECTED);
      setTrafficData(INITIAL_DATA_POINTS);
    }
  }, [status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <Header />

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Connection & Server Selection */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-effect rounded-3xl border border-white/10 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Background Glow */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[80px] transition-all duration-1000 ${
              status === ConnectionStatus.CONNECTED ? 'bg-sky-500/20' : 'bg-rose-500/10'
            }`}></div>

            <h2 className="font-orbitron text-sm uppercase tracking-widest text-slate-500 mb-6">VPN Status</h2>
            
            <button 
              onClick={toggleConnection}
              className={`relative z-10 w-48 h-48 rounded-full border-[8px] flex flex-col items-center justify-center transition-all duration-500 ${
                status === ConnectionStatus.CONNECTED 
                  ? 'border-sky-500 shadow-[0_0_50px_rgba(14,165,233,0.4)] bg-sky-500/10' 
                  : status === ConnectionStatus.CONNECTING
                  ? 'border-amber-500 animate-pulse'
                  : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
              }`}
            >
              <i className={`fa-solid fa-power-off text-5xl mb-2 ${
                status === ConnectionStatus.CONNECTED ? 'text-sky-400' : 'text-slate-600'
              }`}></i>
              <span className="text-xs font-bold tracking-widest uppercase">
                {status === ConnectionStatus.CONNECTED ? 'Disconnect' : status === ConnectionStatus.CONNECTING ? 'Connecting...' : 'Connect'}
              </span>
            </button>

            <div className="mt-8 space-y-1">
              <p className="text-2xl font-orbitron font-bold tracking-tight">
                {status === ConnectionStatus.CONNECTED ? formatTime(connectionTime) : '00:00'}
              </p>
              <p className="text-xs text-slate-500 uppercase font-bold">Uptime Session</p>
            </div>

            <div className="mt-8 flex w-full border-t border-white/5 pt-6 justify-between px-2">
              <div className="text-left">
                <p className="text-xs text-slate-500 uppercase font-bold">IP Address</p>
                <p className="text-sm font-mono text-sky-400">
                  {status === ConnectionStatus.CONNECTED ? '192.158.1.38' : '---.---.---.---'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase font-bold">Protocol</p>
                <p className="text-sm text-fuchsia-400 font-bold">WireGuard v2</p>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-3xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-orbitron text-sm uppercase tracking-widest font-bold">Select Server</h3>
              <i className="fa-solid fa-earth-americas text-slate-500"></i>
            </div>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
              {MOCK_SERVERS.map(server => (
                <ServerCard 
                  key={server.id} 
                  server={server} 
                  isSelected={selectedServer.id === server.id}
                  onSelect={setSelectedServer}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Analytics & Support */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Hero Card */}
          <div className="relative rounded-3xl overflow-hidden cyber-gradient p-1">
            <div className="bg-slate-900 rounded-[calc(1.5rem-2px)] p-8 md:p-12 relative overflow-hidden h-full">
              {/* Decorative circuit lines */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%">
                   <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                   </pattern>
                   <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 animate-pulse-slow">
                  <img 
                    src="https://raw.githubusercontent.com/StackBlitz-User/alsaher-vpn-logo/main/logo.png" 
                    alt="Alsaher VPN" 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(217,70,239,0.5)]"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/id/1024/400/400";
                    }}
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                    The Eagle Protection
                  </span>
                  <h1 className="text-4xl md:text-6xl font-orbitron font-black leading-tight mb-4">
                    UNLEASH YOUR <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-fuchsia-500">FREEDOM</span>
                  </h1>
                  <p className="text-slate-400 max-w-lg mb-8">
                    Experience browsing without boundaries. Alsaher VPN provides military-grade encryption with the speed of an eagle. Total anonymity, global accessibility.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">Privacy</p>
                      <p className="text-xl font-orbitron text-emerald-400">100%</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">Latency</p>
                      <p className="text-xl font-orbitron text-sky-400">12ms</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 col-span-2 sm:col-span-1">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">Servers</p>
                      <p className="text-xl font-orbitron text-fuchsia-400">2.5k+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Real-time Statistics Card */}
            <div className="glass-effect rounded-3xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-orbitron text-sm uppercase tracking-widest font-bold">Network Traffic</h3>
                <div className="flex space-x-4 text-[10px] uppercase font-bold">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                    <span className="text-sky-400">Down</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-fuchsia-500"></div>
                    <span className="text-fuchsia-400">Up</span>
                  </div>
                </div>
              </div>
              <StatChart data={trafficData} />
              <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Total Download</p>
                  <p className="text-lg font-orbitron">4.2 GB</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Total Upload</p>
                  <p className="text-lg font-orbitron">842 MB</p>
                </div>
              </div>
            </div>

            {/* AI Support Chat */}
            <SupportChat />
          </div>

        </div>
      </main>

      <footer className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center sm:text-left flex flex-col sm:row items-center justify-between space-y-4 sm:space-y-0">
        <p className="text-slate-500 text-xs">
          &copy; 2025 ALSAHER VPN TECHNOLOGIES. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center space-x-6 text-xs text-slate-400">
          <a href="#" className="hover:text-sky-400">Privacy Policy</a>
          <a href="#" className="hover:text-sky-400">Terms of Service</a>
          <a href="#" className="hover:text-sky-400">Security Audit</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
