
import React from 'react';
import { BookOpen, Trophy, Home, Users, Star, LogOut } from 'lucide-react';
import { UserStats, ViewState, UserProfile } from '../types';

interface SidebarProps {
  user: UserProfile | null;
  stats: UserStats;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, stats, currentView, onChangeView, onLogout }) => {
  const accuracy = stats.quizTotal > 0 
    ? Math.round((stats.quizCorrect / stats.quizTotal) * 100) 
    : 0;
  
  const xpForNextLevel = 100;
  const currentLevelProgress = (stats.xp % xpForNextLevel) / xpForNextLevel * 100;

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => onChangeView(view)}
      className={`w-full flex items-center gap-4 p-4 rounded-xl transition-colors ${
        currentView === view 
          ? 'bg-green-50 border-2 border-green-200 text-green-600' 
          : 'text-slate-500 hover:bg-slate-100'
      }`}
    >
      <Icon size={24} strokeWidth={currentView === view ? 2.5 : 2} />
      <span className="font-bold text-lg uppercase tracking-wider">{label}</span>
    </button>
  );

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-80 h-screen sticky top-0 p-6 border-r-2 border-slate-200 bg-white z-10">
      <div className="mb-8 pl-2 cursor-pointer" onClick={() => onChangeView('HOME')}>
        <h1 className="text-3xl font-extrabold text-green-500 tracking-tight flex items-center gap-2">
          IdiomLingo
        </h1>
        <p className="text-slate-400 text-sm font-semibold mt-1">Slang it like a native</p>
      </div>

      <div className="mb-6 flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
        <img 
          src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest"} 
          alt="User" 
          className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
        />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-slate-700 truncate">{user?.name || "Guest"}</p>
          <p className="text-xs text-slate-400 font-bold">Free Account</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem view="HOME" icon={Home} label="Learn" />
        <NavItem view="QUIZ" icon={Trophy} label="Practice" />
        <NavItem view="COMMUNITY" icon={Users} label="Community" />
      </nav>

      <div className="mt-auto pt-6 border-t-2 border-slate-100">
        <div className="mb-6">
           <div className="flex justify-between items-end mb-2">
              <span className="font-bold text-slate-700">Level {stats.level}</span>
              <span className="text-xs font-bold text-slate-400">{stats.xp} XP</span>
           </div>
           <div className="h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div 
                className="h-full bg-yellow-400 transition-all duration-500" 
                style={{ width: `${currentLevelProgress}%` }}
              ></div>
           </div>
           <p className="text-xs text-center mt-2 text-slate-400 font-semibold">
              {Math.floor(100 - currentLevelProgress)} XP to Level {stats.level + 1}
           </p>
        </div>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg text-orange-500">
              <BookOpen size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-700">{stats.idiomsPracticeList.length} idioms</p>
            </div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-500 font-bold text-sm transition-colors p-2 rounded-lg hover:bg-red-50"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );
};
