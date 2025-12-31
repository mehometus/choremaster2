
import React from 'react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onSwitchRole: (userId: string) => void;
  availableUsers: User[];
  activeTab: 'dashboard' | 'leaderboard' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'leaderboard' | 'settings') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onSwitchRole, availableUsers, activeTab, setActiveTab }) => {
  return (
    <div className="h-full w-full flex flex-col bg-slate-50 font-sans selection:bg-indigo-100">
      {/* Refined Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-5 pt-10 pb-4 flex items-center justify-between sticky top-0 z-[60]">
        <div className="flex items-center gap-2.5" onClick={() => setActiveTab('dashboard')}>
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200/50">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="font-extrabold text-slate-900 text-lg tracking-tight">ChoreMaster</span>
        </div>
        
        <div className="flex items-center">
          <div className="relative group">
            <button className="flex items-center focus:outline-none active:scale-90 transition-transform duration-200">
              <div className="relative">
                <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" alt="profile" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
            </button>
            <div className="hidden group-hover:block absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl border border-slate-200/50 z-[70] overflow-hidden animate-in fade-in zoom-in duration-200 origin-top-right">
               <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Switch Member</p>
               </div>
               {availableUsers.map(u => (
                 <button 
                   key={u.id} 
                   onClick={() => onSwitchRole(u.id)} 
                   className={`w-full text-left p-4 text-sm hover:bg-indigo-50 flex items-center gap-3 transition-colors ${u.id === user.id ? 'bg-indigo-50/50' : ''}`}
                 >
                   <img src={u.avatar} className="w-8 h-8 rounded-full bg-slate-100" />
                   <div>
                     <p className={`font-semibold ${u.id === user.id ? 'text-indigo-700' : 'text-slate-700'}`}>{u.name}</p>
                     <p className="text-[10px] text-slate-400 font-medium uppercase">{u.role}</p>
                   </div>
                 </button>
               ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="max-w-md mx-auto w-full px-5 py-6">
          {children}
        </div>
      </main>

      {/* Floating Glass Nav */}
      <nav className="fixed bottom-6 left-5 right-5 bg-white/80 backdrop-blur-xl border border-white shadow-2xl shadow-indigo-200/40 rounded-[2.5rem] px-8 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab('dashboard')} 
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === 'dashboard' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <div className={`p-2 rounded-full ${activeTab === 'dashboard' ? 'bg-indigo-50' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'dashboard' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter">Chores</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('leaderboard')} 
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === 'leaderboard' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <div className={`p-2 rounded-full ${activeTab === 'leaderboard' ? 'bg-indigo-50' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'leaderboard' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter">Ranks</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('settings')} 
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === 'settings' ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <div className={`p-2 rounded-full ${activeTab === 'settings' ? 'bg-indigo-50' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'settings' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter">Tools</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
