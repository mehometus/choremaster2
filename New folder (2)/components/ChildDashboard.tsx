
import React, { useState } from 'react';
import { Chore, Submission, SubmissionStatus, User } from '../types';

interface ChildDashboardProps {
  child: User;
  assignedChores: Chore[];
  submissions: Submission[];
  onSubmit: (choreId: string, photo: string) => void;
}

const ChildDashboard: React.FC<ChildDashboardProps> = ({ child, assignedChores, submissions, onSubmit }) => {
  const [active, setActive] = useState<Chore | null>(null);

  const getStatus = (choreId: string) => submissions.find(s => s.choreId === choreId && s.childId === child.id)?.status || null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Vibrant Hero Card */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-[2.5rem] p-7 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-indigo-100 font-bold text-sm mb-1">Hey {child.name}!</p>
          <h2 className="text-3xl font-black tracking-tight leading-tight mb-4">You have {assignedChores.filter(c => getStatus(c.id) !== SubmissionStatus.APPROVED).length} tasks <br/>today</h2>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 inline-flex">
            <span className="text-2xl animate-bounce">🔥</span>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200 leading-none">Streak</p>
              <p className="text-sm font-bold">5 Days Strong</p>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-indigo-500/30 rounded-full blur-2xl"></div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">My Todo List</h3>
        </div>
        
        {assignedChores.length === 0 ? (
          <div className="bg-white p-10 rounded-[2rem] border border-slate-200 text-center">
            <p className="text-slate-400 font-semibold italic">No chores assigned yet. Enjoy!</p>
          </div>
        ) : (
          assignedChores.map(c => {
            const status = getStatus(c.id);
            const isDone = status === SubmissionStatus.APPROVED;
            const isPending = status === SubmissionStatus.PENDING;
            
            return (
              <div 
                key={c.id} 
                className={`group bg-white p-5 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between ${isDone ? 'border-emerald-100 bg-emerald-50/20' : isPending ? 'border-amber-100' : 'border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isDone ? 'bg-emerald-100 text-emerald-600' : isPending ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500'}`}>
                    {isDone ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className={`font-black tracking-tight ${isDone ? 'text-emerald-800/40 line-through' : 'text-slate-800'}`}>{c.title}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{isDone ? 'Completed' : isPending ? 'Reviewing...' : 'Pending'}</p>
                  </div>
                </div>
                
                {!status || status === SubmissionStatus.REJECTED ? (
                  <button 
                    onClick={() => setActive(c)} 
                    className="bg-indigo-600 hover:bg-indigo-700 active:scale-90 transition-all text-white px-5 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-indigo-100"
                  >
                    Finish
                  </button>
                ) : isPending ? (
                  <div className="flex flex-col items-end opacity-60">
                    <span className="text-amber-500 font-black text-[10px] uppercase">Reviewing</span>
                  </div>
                ) : (
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Verified</span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modern Proof Modal */}
      {active && (
        <div className="fixed inset-0 bg-slate-900 z-[100] flex flex-col items-center animate-in fade-in duration-300">
          <div className="flex-1 flex flex-col w-full max-w-lg p-8 items-center justify-center">
            <header className="text-center mb-10">
              <p className="text-indigo-400 font-black text-xs uppercase tracking-widest mb-2">Proof required</p>
              <h3 className="text-3xl font-black text-white tracking-tight leading-tight">Snap a photo of your <br/> completed {active.title}</h3>
            </header>
            
            <label className="w-full aspect-square max-w-xs bg-slate-800 border-4 border-dashed border-slate-700 rounded-[3rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-slate-800/50 transition-all active:scale-95">
              <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/20 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-slate-400 font-black tracking-widest uppercase text-xs">Tap to Capture</span>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment" 
                className="hidden" 
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const r = new FileReader();
                    r.onloadend = () => { onSubmit(active.id, r.result as string); setActive(null); };
                    r.readAsDataURL(f);
                  }
                }} 
              />
            </label>
            
            <button onClick={() => setActive(null)} className="mt-12 text-slate-500 font-black hover:text-white transition-colors uppercase tracking-widest text-xs">Cancel & Go back</button>
          </div>
          
          <div className="w-full p-8 text-center text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            Proof is automatically sent to Mom for approval
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildDashboard;
