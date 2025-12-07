import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Category, Idiom } from '../types';
import { IdiomCard } from './IdiomCard';
import { Button } from './Button';

interface LessonViewProps {
  category: Category;
  idioms: Idiom[];
  practiceList: string[];
  onTogglePractice: (id: string) => void;
  onBack: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ 
  category, 
  idioms, 
  practiceList, 
  onTogglePractice,
  onBack 
}) => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="!px-3">
          <ArrowLeft size={24} />
        </Button>
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-700">{category}</h2>
          <p className="text-slate-500 font-medium">Master these phrases to sound like a local.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {idioms.map((idiom) => (
          <IdiomCard 
            key={idiom.id} 
            idiom={idiom} 
            isAdded={practiceList.includes(idiom.id)}
            onTogglePractice={onTogglePractice}
          />
        ))}
      </div>
    </div>
  );
};