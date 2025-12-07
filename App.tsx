
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { QuizView } from './components/QuizView';
import { CommunityView } from './components/CommunityView';
import { LoginView } from './components/LoginView';
import { AddIdiomModal } from './components/AddIdiomModal';
import { Chatbot } from './components/Chatbot';
import { IDIOMS } from './data/idioms';
import { UserStats, ViewState, Category, Idiom, UserProfile } from './types';
import { Menu, Zap, Plus } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  
  // State for data
  const [allIdioms, setAllIdioms] = useState<Idiom[]>(IDIOMS);
  const [showAddModal, setShowAddModal] = useState(false);

  const [practiceList, setPracticeList] = useState<string[]>([]);
  const [stats, setStats] = useState<UserStats>({
    idiomsPracticeList: [],
    quizTotal: 0,
    quizCorrect: 0,
    xp: 0,
    level: 1
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeCategories = Array.from(new Set(allIdioms.map(i => i.category)));

  // Mock Login Handler
  const handleLogin = (provider: 'google' | 'facebook' | 'guest') => {
    let mockUser: UserProfile;
    
    if (provider === 'google') {
      mockUser = {
        id: 'u_google_123',
        name: 'Alex Pham',
        email: 'alex.pham@gmail.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        provider: 'google'
      };
    } else if (provider === 'facebook') {
      mockUser = {
        id: 'u_fb_456',
        name: 'Alex Pham',
        email: 'alex.p@facebook.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        provider: 'facebook'
      };
    } else {
      // Guest
      mockUser = {
        id: 'u_guest_' + Date.now(),
        name: 'Guest User',
        email: '',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
        provider: 'guest'
      };
    }
    setUser(mockUser);
    setStats(s => ({ ...s, xp: 120 })); // Give starter XP
  };

  const handleLogout = () => {
    setUser(null);
    setView('HOME');
    setPracticeList([]);
    setStats({
      idiomsPracticeList: [],
      quizTotal: 0,
      quizCorrect: 0,
      xp: 0,
      level: 1
    });
  };

  const handleTogglePractice = (id: string) => {
    setPracticeList(prev => {
      const isAdding = !prev.includes(id);
      const newList = isAdding 
        ? [...prev, id]
        : prev.filter(itemId => itemId !== id);
      
      setStats(s => ({ 
        ...s, 
        idiomsPracticeList: newList,
        xp: isAdding ? s.xp + 10 : s.xp
      }));
      return newList;
    });
  };

  const handleFinishQuiz = (correct: number, total: number) => {
    const xpGained = correct * 20;
    setStats(prev => {
      const newXP = prev.xp + xpGained;
      return {
        ...prev,
        quizCorrect: prev.quizCorrect + correct,
        quizTotal: prev.quizTotal + total,
        xp: newXP,
        level: Math.floor(newXP / 100) + 1
      };
    });
  };

  const handleAddCustomIdiom = (newIdiom: Idiom) => {
    setAllIdioms(prev => [newIdiom, ...prev]);
    setPracticeList(prev => [...prev, newIdiom.id]);
    setStats(s => ({ ...s, xp: s.xp + 50 })); 
    alert(`Added "${newIdiom.idiom}"! You gained 50 XP.`);
  };

  // If not logged in, show Login Screen
  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (view === 'QUIZ') {
      return (
        <QuizView 
          practiceList={practiceList} 
          onFinishQuiz={handleFinishQuiz}
          onBack={() => setView('HOME')}
        />
      );
    }

    if (view === 'COMMUNITY') {
      return <CommunityView user={user} currentUserXP={stats.xp} />;
    }

    if (selectedCategory && view === 'LESSON') {
      const categoryIdioms = allIdioms.filter(i => i.category === selectedCategory);
      return (
        <LessonView 
          category={selectedCategory} 
          idioms={categoryIdioms} 
          practiceList={practiceList}
          onTogglePractice={handleTogglePractice}
          onBack={() => {
            setSelectedCategory(null);
            setView('HOME');
          }}
        />
      );
    }

    // HOME VIEW
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-700 mb-2">Welcome back, {user.name.split(' ')[0]}!</h2>
            <p className="text-slate-500 font-medium text-lg">Ready to slang?</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="hidden md:flex items-center gap-2 font-bold text-green-500 hover:bg-green-50 px-4 py-2 rounded-xl transition-colors border-2 border-transparent hover:border-green-100"
          >
            <Plus size={20} /> Add your own
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setView('LESSON');
              }}
              className="group relative bg-white border-2 border-slate-200 rounded-2xl p-6 text-left hover:border-sky-400 transition-all hover:-translate-y-1 shadow-[0_4px_0_0_#e2e8f0] hover:shadow-[0_4px_0_0_#38bdf8] active:translate-y-0 active:shadow-none"
            >
              <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                START
              </div>
              <h3 className="font-bold text-xl text-slate-700 mb-2">{cat}</h3>
              <p className="text-slate-400 text-sm font-semibold flex items-center gap-1">
                <Zap size={14} className="text-yellow-400 fill-current" />
                {allIdioms.filter(i => i.category === cat).length} Idioms
              </p>
            </button>
          ))}
          
          <button
             onClick={() => setShowAddModal(true)}
             className="md:hidden border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 gap-2 hover:bg-slate-50 hover:border-slate-400 transition-colors"
          >
             <Plus size={32} />
             <span className="font-bold">Add Custom Slang</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-white md:bg-gray-50 font-nunito animate-fade-in">
      <Sidebar 
        user={user}
        stats={stats} 
        currentView={view} 
        onChangeView={(v) => {
          setView(v);
          setSelectedCategory(null);
          setMobileMenuOpen(false);
        }}
        onLogout={handleLogout}
      />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-slate-200 p-4 z-40 flex justify-between items-center shadow-sm">
        <h1 className="text-2xl font-extrabold text-green-500 tracking-tight">IdiomLingo</h1>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
              <Zap size={14} className="text-yellow-500 fill-current" />
              <span className="text-xs font-bold text-slate-600">{stats.xp}</span>
           </div>
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-500">
             <Menu size={28} />
           </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-800/50 z-50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
           <div className="absolute right-0 top-0 bottom-0 w-64 bg-white p-6 shadow-xl" onClick={e => e.stopPropagation()}>
             <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <img src={user.avatar} className="w-10 h-10 rounded-full" />
                <div>
                   <p className="font-bold text-slate-700">{user.name}</p>
                   <p className="text-xs text-slate-400">Level {stats.level}</p>
                </div>
             </div>
             <div className="space-y-4">
               <button onClick={() => { setView('HOME'); setMobileMenuOpen(false); }} className="w-full text-left font-bold text-slate-600 text-xl py-2">Learn</button>
               <button onClick={() => { setView('QUIZ'); setMobileMenuOpen(false); }} className="w-full text-left font-bold text-slate-600 text-xl py-2">Practice</button>
               <button onClick={() => { setView('COMMUNITY'); setMobileMenuOpen(false); }} className="w-full text-left font-bold text-slate-600 text-xl py-2">Community</button>
               <button onClick={handleLogout} className="w-full text-left font-bold text-red-500 text-xl py-2">Sign Out</button>
             </div>
           </div>
        </div>
      )}

      <main className="flex-1 p-6 md:p-10 mt-16 md:mt-0 overflow-y-auto h-screen relative">
        {renderContent()}
      </main>

      <Chatbot />

      {showAddModal && (
        <AddIdiomModal 
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomIdiom}
        />
      )}
    </div>
  );
}
