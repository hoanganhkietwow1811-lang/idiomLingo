
import React, { useState } from 'react';
import { Crown, ThumbsUp, MessageSquare, Heart, Clock, Send } from 'lucide-react';
import { LeaderboardEntry, CommunityPost, VoteCandidate, UserProfile } from '../types';
import { Button } from './Button';

// Initial Mock Data
const INITIAL_LEADERBOARD_DATA: LeaderboardEntry[] = [
  { id: '1', name: 'Minh Tuấn', xp: 2450, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
  { id: '2', name: 'Sarah Nguyen', xp: 2100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka' },
  { id: '3', name: 'Huy Trần', xp: 1850, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  { id: '4', name: 'Linh Dan', xp: 1600, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kitty' },
];

const INITIAL_FEED_DATA: CommunityPost[] = [
  { id: '1', user: 'Minh Tuấn', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', content: 'Just learned that "Break a leg" doesn\'t mean breaking actual legs. 😂 English is weird!', likes: 45, time: '2h ago' },
  { id: '2', user: 'Linh Dan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kitty', content: 'Anyone wants to practice "Relationship" idioms? I keep forgetting what "Ghosting" exactly means.', likes: 12, time: '5h ago' },
];

const INITIAL_VOTE_CANDIDATES: VoteCandidate[] = [
  { id: 'v1', slang: 'Rizz', meaning: 'Sức hút, khả năng tán tỉnh (Charisma)', votes: 156 },
  { id: 'v2', slang: 'Delulu', meaning: 'Ảo tưởng (Delusional)', votes: 142 },
  { id: 'v3', slang: 'Ick', meaning: 'Cảm giác rùng mình, mất hứng đột ngột', votes: 98 },
];

interface CommunityViewProps {
  user: UserProfile | null;
  currentUserXP: number;
}

export const CommunityView: React.FC<CommunityViewProps> = ({ user, currentUserXP }) => {
  const [activeTab, setActiveTab] = useState<'LEADERBOARD' | 'FEED' | 'VOTE'>('LEADERBOARD');
  
  // Use state to allow updates during the session
  const [votes, setVotes] = useState(INITIAL_VOTE_CANDIDATES);
  const [hasVoted, setHasVoted] = useState(false);
  
  const [feed, setFeed] = useState(INITIAL_FEED_DATA);
  const [newPostContent, setNewPostContent] = useState('');

  const handleVote = (id: string) => {
    if (hasVoted) return;
    setVotes(prev => prev.map(v => v.id === id ? { ...v, votes: v.votes + 1 } : v));
    setHasVoted(true);
  };

  const handlePost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost: CommunityPost = {
      id: Date.now().toString(),
      user: user?.name || 'Guest',
      avatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
      content: newPostContent,
      likes: 0,
      time: 'Just now'
    };

    setFeed(prev => [newPost, ...prev]);
    setNewPostContent('');
  };

  // Merge current user into leaderboard dynamically
  const leaderboard = [
    ...INITIAL_LEADERBOARD_DATA,
    { 
      id: user?.id || 'me', 
      name: user?.name || 'You', 
      xp: currentUserXP, 
      avatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
      isCurrentUser: true 
    }
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-slate-700 mb-2">Community Hub</h2>
        <p className="text-slate-500 font-medium">Connect, Compete, and Vote.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 bg-slate-100 p-1 rounded-xl w-full md:w-auto inline-flex overflow-x-auto">
        <button 
          onClick={() => setActiveTab('LEADERBOARD')}
          className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-bold text-sm transition-all whitespace-nowrap ${activeTab === 'LEADERBOARD' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Leaderboard
        </button>
        <button 
          onClick={() => setActiveTab('FEED')}
          className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-bold text-sm transition-all whitespace-nowrap ${activeTab === 'FEED' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Social Feed
        </button>
        <button 
          onClick={() => setActiveTab('VOTE')}
          className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-bold text-sm transition-all whitespace-nowrap ${activeTab === 'VOTE' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Vote Slang
        </button>
      </div>

      {/* LEADERBOARD */}
      {activeTab === 'LEADERBOARD' && (
        <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2">
          {leaderboard.map((entry, idx) => (
            <div 
              key={entry.id} 
              className={`flex items-center gap-4 p-4 border-b border-slate-100 last:border-0 ${entry.isCurrentUser ? 'bg-green-50' : 'hover:bg-slate-50'}`}
            >
              <div className="w-8 font-bold text-slate-400 text-center">
                {idx === 0 ? <Crown size={24} className="text-yellow-400 mx-auto fill-current" /> : idx + 1}
              </div>
              <img src={entry.avatar} alt={entry.name} className="w-12 h-12 rounded-full border-2 border-slate-200" />
              <div className="flex-1">
                <p className={`font-bold ${entry.isCurrentUser ? 'text-green-700' : 'text-slate-700'}`}>
                  {entry.name} {entry.isCurrentUser && '(You)'}
                </p>
                <p className="text-xs text-slate-400 font-bold">{Math.floor(entry.xp / 100) + 1} Level</p>
              </div>
              <div className="font-bold text-slate-600">
                {entry.xp} XP
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FEED */}
      {activeTab === 'FEED' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
           {/* Post Input */}
           <div className="bg-white p-4 rounded-2xl border-2 border-slate-200 flex flex-col md:flex-row gap-4">
              <img src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest"} className="w-10 h-10 rounded-full border border-slate-200 hidden md:block" />
              <div className="flex-1 flex gap-2">
                <input 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder={`What's on your mind, ${user?.name?.split(' ')[0] || 'friend'}?`} 
                  className="flex-1 bg-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white focus:border-green-200 border-2 border-transparent transition-all" 
                  onKeyDown={(e) => e.key === 'Enter' && handlePost()}
                />
                <Button onClick={handlePost} disabled={!newPostContent.trim()} className="!py-2 !px-4">
                  <Send size={18} />
                </Button>
              </div>
           </div>

           {feed.map(post => (
             <div key={post.id} className="bg-white p-6 rounded-2xl border-2 border-slate-200">
                <div className="flex items-center gap-3 mb-3">
                   <img src={post.avatar} className="w-10 h-10 rounded-full border border-slate-200" />
                   <div>
                      <p className="font-bold text-slate-700 text-sm">{post.user}</p>
                      <p className="text-xs text-slate-400 font-semibold">{post.time}</p>
                   </div>
                </div>
                <p className="text-slate-600 mb-4 font-medium">{post.content}</p>
                <div className="flex gap-6 border-t pt-3 border-slate-100">
                   <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors font-bold text-sm group">
                      <Heart size={18} className="group-active:scale-125 transition-transform" /> {post.likes}
                   </button>
                   <button className="flex items-center gap-2 text-slate-400 hover:text-sky-500 transition-colors font-bold text-sm">
                      <MessageSquare size={18} /> Reply
                   </button>
                </div>
             </div>
           ))}
        </div>
      )}

      {/* VOTE */}
      {activeTab === 'VOTE' && (
        <div className="animate-in fade-in slide-in-from-bottom-2">
          <div className="bg-purple-100 border-2 border-purple-200 p-6 rounded-2xl mb-6 flex items-start gap-4">
            <div className="bg-purple-500 text-white p-2 rounded-xl">
               <Clock size={24} />
            </div>
            <div>
               <h3 className="font-bold text-purple-700 text-lg">Weekly Slang Vote</h3>
               <p className="text-purple-600/80 text-sm">Vote for the slang you want to see added to the official list next week! Top voted slang gets added.</p>
            </div>
          </div>

          <div className="grid gap-4">
            {votes.map(candidate => (
              <div key={candidate.id} className="bg-white border-2 border-slate-200 p-4 rounded-2xl flex items-center justify-between group hover:border-sky-300 transition-colors">
                 <div>
                    <h4 className="text-xl font-extrabold text-slate-700">{candidate.slang}</h4>
                    <p className="text-slate-500 text-sm">{candidate.meaning}</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-400">{candidate.votes} votes</span>
                    <Button 
                      disabled={hasVoted} 
                      onClick={() => handleVote(candidate.id)}
                      variant={hasVoted ? 'ghost' : 'secondary'}
                      className="!py-2 !px-4"
                    >
                      <ThumbsUp size={18} />
                    </Button>
                 </div>
              </div>
            ))}
          </div>
          {hasVoted && (
            <p className="text-center text-slate-400 font-bold mt-4 text-sm">Thanks for voting! Come back next week.</p>
          )}
        </div>
      )}
    </div>
  );
};
