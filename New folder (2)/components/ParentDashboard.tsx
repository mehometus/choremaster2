
import React, { useState } from 'react';
import { Chore, Submission, SubmissionStatus, User, ChoreFrequency } from '../types';

interface ParentDashboardProps {
  chores: Chore[];
  submissions: Submission[];
  children: User[];
  onAddChore: (chore: Partial<Chore>) => void;
  onReview: (submissionId: string, status: SubmissionStatus) => void;
}

const ParentDashboard: React.FC<ParentDashboardProps> = ({ chores, submissions, children, onAddChore, onReview }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newChore, setNewChore] = useState<Partial<Chore>>({ title: '', assignedToIds: [], frequency: ChoreFrequency.DAILY });
  
  const pendingReview = submissions.filter(s => s.status === SubmissionStatus.PENDING);

  // Calculate chores that haven't been submitted yet
  const remainingTasks = chores.flatMap(chore => {
    return chore.assignedToIds.map(childId => {
      const child = children.find(c => c.id === childId);
      const submission = submissions.find(s => s.choreId === chore.id && s.childId === childId && (s.status === SubmissionStatus.APPROVED || s.status === SubmissionStatus.PENDING));
      
      if (!submission) {
        return { chore, child };
      }
      return null;
    }).filter(Boolean);
  }) as { chore: Chore, child: User }[];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Parent Desk</h1>
        <p className="text-slate-500 font-medium">Manage family productivity</p>
      </header>

      {/* Section 1: Review Submissions (The Referee part) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">To Review</h2>
          <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">{pendingReview.length} pending</span>
        </div>
        
        {pendingReview.length === 0 ? (
          <div className="bg-white/50 border-2 border-dashed border-slate-200 p-8 rounded-[2rem] text-center">
            <p className="text-slate-400 font-semibold text-sm">Nothing to verify right now.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {pendingReview.map(s => {
              const child = children.find(c => c.id === s.childId);
              const chore = chores.find(c => c.id === s.choreId);
              return (
                <div key={s.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-200/60 hover:shadow-xl transition-shadow duration-300">
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={child?.avatar} className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm" />
                      <div>
                        <p className="text-sm font-black text-slate-800">{child?.name}</p>
                        <p className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-md inline-block">{chore?.title}</p>
                      </div>
                    </div>
                    <img src={s.photoUrl} className="w-full h-52 object-cover rounded-2xl shadow-inner bg-slate-100" />
                  </div>
                  <div className="flex border-t border-slate-100 p-2 gap-2 bg-slate-50/30">
                    <button 
                      onClick={() => onReview(s.id, SubmissionStatus.APPROVED)} 
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] transition-all text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => onReview(s.id, SubmissionStatus.REJECTED)} 
                      className="flex-1 bg-white hover:bg-rose-50 border border-slate-200 text-rose-500 font-bold py-3.5 rounded-xl text-sm transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Chores Still Needed (The Accountability part) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Still Working</h2>
          <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{remainingTasks.length} tasks</span>
        </div>

        {remainingTasks.length === 0 ? (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[2rem] text-center">
            <p className="text-emerald-700 font-bold text-sm">Everything is done! 🎉</p>
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] border border-slate-200/60 overflow-hidden shadow-sm">
            {remainingTasks.map((item, idx) => (
              <div key={`${item.chore.id}-${item.child.id}`} className={`p-4 flex items-center justify-between ${idx !== 0 ? 'border-t border-slate-50' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={item.child.avatar} className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-400 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 leading-tight">{item.chore.title}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Assigned to {item.child.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-slate-300 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-black text-slate-400 uppercase">Awaiting</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="pt-2">
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="w-full bg-slate-900 text-white p-5 rounded-[2rem] font-black shadow-xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-[0.98] transition-transform"
        >
          <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          New Assignment
        </button>
      </section>

      {/* Modern Slide-up Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full rounded-t-[3rem] p-8 pb-16 shadow-2xl z-10 animate-in slide-in-from-bottom duration-300 ease-out">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
            <h3 className="text-2xl font-black mb-6 tracking-tight">Create Assignment</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Task Name</label>
                <input 
                  autoFocus
                  placeholder="e.g. Clean the kitchen" 
                  className="w-full p-5 bg-slate-100/50 focus:bg-white border-2 border-transparent focus:border-indigo-500 rounded-2xl transition-all outline-none font-semibold text-slate-800" 
                  onChange={e => setNewChore({...newChore, title: e.target.value})} 
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-3 px-1">Assign to kids</label>
                <div className="flex gap-4">
                  {children.map(c => (
                    <button 
                      key={c.id} 
                      onClick={() => {
                        const current = newChore.assignedToIds || [];
                        setNewChore({...newChore, assignedToIds: current.includes(c.id) ? current.filter(id => id !== c.id) : [...current, c.id]});
                      }} 
                      className={`relative group transition-transform active:scale-90 ${newChore.assignedToIds?.includes(c.id) ? 'scale-110' : 'opacity-60'}`}
                    >
                      <img src={c.avatar} className={`w-14 h-14 rounded-full border-4 transition-all ${newChore.assignedToIds?.includes(c.id) ? 'border-indigo-500 shadow-lg shadow-indigo-100' : 'border-transparent'}`} />
                      {newChore.assignedToIds?.includes(c.id) && (
                        <div className="absolute -top-1 -right-1 bg-indigo-500 text-white rounded-full p-1 shadow-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                      <p className="text-[10px] font-bold text-slate-600 text-center mt-1">{c.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={() => { if(newChore.title && newChore.assignedToIds?.length) { onAddChore(newChore); setIsModalOpen(false); } }} 
                  disabled={!newChore.title || !newChore.assignedToIds?.length}
                  className="w-full bg-indigo-600 disabled:bg-slate-200 text-white p-5 rounded-2xl font-black shadow-xl shadow-indigo-200 transition-all active:scale-[0.98]"
                >
                  Confirm Assignment
                </button>
                <button onClick={() => setIsModalOpen(false)} className="w-full text-slate-400 mt-4 font-bold text-sm">Dismiss</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentDashboard;
