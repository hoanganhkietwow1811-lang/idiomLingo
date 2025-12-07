import React from 'react';
import { Volume2, CheckCircle, PlusCircle } from 'lucide-react';
import { Idiom } from '../types';
import { Button } from './Button';

interface IdiomCardProps {
  idiom: Idiom;
  isAdded: boolean;
  onTogglePractice: (id: string) => void;
}

export const IdiomCard: React.FC<IdiomCardProps> = ({ idiom, isAdded, onTogglePractice }) => {
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 flex flex-col h-full shadow-[0_4px_0_0_#e2e8f0] hover:translate-y-[-2px] hover:shadow-[0_6px_0_0_#e2e8f0] transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="bg-green-100 text-green-600 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide">
          {idiom.category}
        </div>
        <button 
          onClick={() => speak(idiom.idiom)}
          className="text-slate-400 hover:text-sky-500 transition-colors"
          aria-label="Listen"
        >
          <Volume2 size={20} />
        </button>
      </div>

      <h3 className="text-2xl font-extrabold text-slate-700 mb-1">{idiom.idiom}</h3>
      <p className="text-lg text-slate-500 mb-4 font-medium">{idiom.meaningVi}</p>

      <div className="bg-slate-50 p-4 rounded-xl mb-4 border border-slate-100">
        <p className="text-slate-600 italic text-sm mb-2">"{idiom.exampleEn}"</p>
        <p className="text-slate-400 text-xs">{idiom.exampleVi}</p>
      </div>

      <div className="mt-auto">
        <div className="mb-4 flex items-start gap-2">
          <span className="text-lg">💡</span>
          <p className="text-sm text-slate-500 leading-relaxed">{idiom.explanationVi}</p>
        </div>

        <Button 
          variant={isAdded ? "outline" : "secondary"} 
          fullWidth 
          onClick={() => onTogglePractice(idiom.id)}
          className={isAdded ? "!border-green-200 !text-green-600 !bg-green-50" : ""}
        >
          {isAdded ? (
            <>
              <CheckCircle size={18} /> Added to Practice
            </>
          ) : (
            <>
              <PlusCircle size={18} /> Add to Practice
            </>
          )}
        </Button>
      </div>
    </div>
  );
};