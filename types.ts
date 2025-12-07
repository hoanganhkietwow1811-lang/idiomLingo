
export type Category = 'Daily Slang' | 'Internet Slang' | 'Work & Study' | 'Relationship' | 'Funny Idioms' | 'User Added';

export interface Idiom {
  id: string;
  category: Category;
  idiom: string;
  meaningVi: string;
  explanationVi: string;
  exampleEn: string;
  exampleVi: string;
}

export interface UserStats {
  idiomsPracticeList: string[]; // List of idiom IDs
  quizTotal: number;
  quizCorrect: number;
  xp: number;
  level: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider: 'google' | 'facebook' | 'guest';
}

export type ViewState = 'HOME' | 'LESSON' | 'QUIZ' | 'COMMUNITY';

export interface Question {
  type: 'MULTIPLE_CHOICE' | 'FILL_BLANK';
  targetIdiom: Idiom;
  options?: string[]; // For multiple choice (meanings)
}

// Social & Community Types
export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface CommunityPost {
  id: string;
  user: string;
  avatar: string;
  content: string;
  likes: number;
  time: string;
}

export interface VoteCandidate {
  id: string;
  slang: string;
  meaning: string;
  votes: number;
}

// Chatbot Types
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
