
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 relative">
             <img 
               src="https://raw.githubusercontent.com/StackBlitz-User/alsaher-vpn-logo/main/logo.png" 
               alt="Alsaher Logo" 
               className="w-full h-full object-contain"
               onError={(e) => {
                 // Fallback if the raw URL isn't ready or accessible
                 e.currentTarget.src = "https://picsum.photos/id/1024/200/200";
               }}
             />
          </div>
          <span className="font-orbitron text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-fuchsia-500">
            ALSAHER VPN
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-sky-400 transition-colors">Dashboard</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Global Map</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Settings</a>
          <button className="px-4 py-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/20 transition-all">
            Upgrade Pro
          </button>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-500">Premium Account</p>
            <p className="text-sm font-semibold">User_8422</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-fuchsia-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
              <i className="fa-solid fa-user text-slate-400 text-xs"></i>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
