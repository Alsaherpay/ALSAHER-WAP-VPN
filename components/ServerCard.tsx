
import React from 'react';
import { Server } from '../types';

interface ServerCardProps {
  server: Server;
  isSelected: boolean;
  onSelect: (server: Server) => void;
}

const ServerCard: React.FC<ServerCardProps> = ({ server, isSelected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(server)}
      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
        isSelected 
          ? 'bg-sky-500/10 border-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.3)]' 
          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500'
      }`}
    >
      <div className="flex items-center space-x-4">
        <span className="text-2xl">{server.flag}</span>
        <div>
          <h4 className="font-semibold text-sm">{server.country}</h4>
          <p className="text-xs text-slate-400">{server.city}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Ping</p>
          <p className={`text-sm font-orbitron ${server.ping < 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {server.ping}ms
          </p>
        </div>
        <div className="w-12 h-1 rounded-full bg-slate-700 overflow-hidden hidden sm:block">
          <div 
            className={`h-full transition-all duration-1000 ${server.load > 70 ? 'bg-rose-500' : 'bg-sky-400'}`}
            style={{ width: `${server.load}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ServerCard;
