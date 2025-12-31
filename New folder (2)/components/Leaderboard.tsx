
import React from 'react';
import { User, Submission, SubmissionStatus } from '../types';

const Leaderboard: React.FC<{ children: User[], submissions: Submission[] }> = ({ children, submissions }) => {
  const stats = children.map(c => ({
    ...c,
    count: submissions.filter(s => s.childId === c.id && s.status === SubmissionStatus.APPROVED).length
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="text-center py-4">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Family Hall of Fame</h2>
        <p className="text-slate-500 font-medium">Who's leading this week?</p>
      </header>

      <div className="space-y-4">
        {stats.map((c, i) => {
          const isTop = i === 0;
          const isSecond = i === 1;
          const isThird = i === 2;
          
          return (
            <div 
              key={c.id} 
              className={`relative overflow-hidden p-6 rounded-[2rem] flex items-center justify-between transition-all border ${isTop ? 'bg-white border-amber-200 shadow-xl shadow-amber-100/50 scale-[1.02]' : 'bg-white border-slate-100 shadow-sm'}`}
            >
              {isTop && (
                <div className="absolute top-0 right-0 px-4 py-1 bg-amber-400 text-white text-[10px] font-black uppercase tracking-widest rounded-bl-2xl">
                  Weekly Champ
                </div>
              )}
              
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center absolute -top-1 -left-1 z-10 text-[10px] font-black ${isTop ? 'bg-amber-400 text-white' : isSecond ? 'bg-slate-300 text-white' : isThird ? 'bg-amber-600/30 text-amber-900' : 'bg-slate-100 text-slate-400'}`}>
                    {i + 1}
                  </div>
                  <img src={c.avatar} className={`w-14 h-14 rounded-full border-2 bg-slate-100 ${isTop ? 'border-amber-400' : 'border-white'}`} />
                </div>
                <div>
                  <span className={`font-black text-lg ${isTop ? 'text-slate-900' : 'text-slate-800'}`}>{c.name}</span>
                  <div className="flex gap-1 mt-0.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <svg key={star} className={`h-3 w-3 ${star <= (isTop ? 5 : isSecond ? 4 : 3) ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`text-3xl font-black ${isTop ? 'text-indigo-600' : 'text-slate-800'}`}>{c.count}</span>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mt-1">Done</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50">
        <h4 className="text-sm font-black text-indigo-900 mb-2">Rewards unlocking soon!</h4>
        <p className="text-xs text-indigo-600 font-medium">Keep completing chores to earn badges and special family privileges.</p>
      </div>
    </div>
  );
};

export default Leaderboard;
