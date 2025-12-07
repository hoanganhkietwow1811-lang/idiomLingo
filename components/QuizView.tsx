import React, { useState, useEffect, useCallback } from 'react';
import { Check, X, ArrowRight, RefreshCcw } from 'lucide-react';
import { Idiom, Question } from '../types';
import { IDIOMS } from '../data/idioms';
import { Button } from './Button';

interface QuizViewProps {
  practiceList: string[];
  onFinishQuiz: (correct: number, total: number) => void;
  onBack: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ practiceList, onFinishQuiz, onBack }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [textInput, setTextInput] = useState('');
  const [feedback, setFeedback] = useState<'CORRECT' | 'INCORRECT' | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Generate quiz questions
  useEffect(() => {
    if (practiceList.length < 1) return;

    const quizItems = IDIOMS.filter(i => practiceList.includes(i.id));
    const generatedQuestions: Question[] = quizItems.sort(() => 0.5 - Math.random()).slice(0, 10).map(item => {
      const isMC = Math.random() > 0.5;
      
      if (isMC) {
        // Generate distractors
        const others = IDIOMS.filter(i => i.id !== item.id).map(i => i.meaningVi);
        const distractors = others.sort(() => 0.5 - Math.random()).slice(0, 3);
        const options = [...distractors, item.meaningVi].sort(() => 0.5 - Math.random());
        
        return {
          type: 'MULTIPLE_CHOICE',
          targetIdiom: item,
          options
        };
      } else {
        return {
          type: 'FILL_BLANK',
          targetIdiom: item
        };
      }
    });

    setQuestions(generatedQuestions);
  }, [practiceList]);

  const handleCheckAnswer = () => {
    const currentQ = questions[currentIndex];
    let isCorrect = false;

    if (currentQ.type === 'MULTIPLE_CHOICE') {
      isCorrect = selectedOption === currentQ.targetIdiom.meaningVi;
    } else {
      isCorrect = textInput.toLowerCase().trim() === currentQ.targetIdiom.idiom.toLowerCase();
    }

    setFeedback(isCorrect ? 'CORRECT' : 'INCORRECT');
    if (isCorrect) setScore(prev => prev + 1);
    
    // Play sound (optional)
    const audio = new Audio(isCorrect ? 'https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3' : 'https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3');
    audio.volume = 0.2;
    audio.play().catch(() => {}); // Ignore errors if user hasn't interacted
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setFeedback(null);
      setSelectedOption('');
      setTextInput('');
    } else {
      setShowResult(true);
      onFinishQuiz(score + (feedback === 'CORRECT' ? 0 : 0), questions.length); 
      // Note: Score state is already updated in handleCheckAnswer
    }
  };

  if (practiceList.length < 4) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="text-6xl mb-4">😴</div>
        <h2 className="text-2xl font-bold text-slate-700 mb-2">Not enough idioms!</h2>
        <p className="text-slate-500 mb-6 max-w-md">You need to add at least 4 idioms to your practice list to start a quiz. Go explore the lessons!</p>
        <Button onClick={onBack}>Go to Lessons</Button>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6 animate-fade-in">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-extrabold text-slate-700 mb-2">Quiz Complete!</h2>
        <p className="text-slate-500 mb-8 text-lg">You scored <span className="text-green-500 font-bold text-2xl">{score}</span> out of <span className="font-bold text-2xl">{questions.length}</span></p>
        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack}>Back Home</Button>
          <Button onClick={() => window.location.reload()}>Try Again</Button> 
          {/* Simple reload for specific demo simplicity, ideally reset state */}
        </div>
      </div>
    );
  }

  if (questions.length === 0) return <div>Loading...</div>;

  const currentQ = questions[currentIndex];
  const progressPercent = ((currentIndex) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8">
      {/* Header / Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-slate-400 font-bold uppercase text-xs mb-2">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>Score: {score}</span>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-400 transition-all duration-500 ease-out" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
          {currentQ.type === 'MULTIPLE_CHOICE' ? (
            <>What does <span className="text-green-500 border-b-4 border-green-200">{currentQ.targetIdiom.idiom}</span> mean?</>
          ) : (
            <>Complete the sentence</>
          )}
        </h2>

        {currentQ.type === 'MULTIPLE_CHOICE' ? (
          <div className="grid grid-cols-1 gap-3">
            {currentQ.options?.map((option, idx) => (
              <button
                key={idx}
                disabled={feedback !== null}
                onClick={() => setSelectedOption(option)}
                className={`p-4 rounded-xl border-2 text-left font-medium text-lg transition-all ${
                  feedback !== null && option === currentQ.targetIdiom.meaningVi
                    ? 'bg-green-100 border-green-500 text-green-700' // Show correct always at end
                    : feedback !== null && option === selectedOption && option !== currentQ.targetIdiom.meaningVi
                    ? 'bg-red-100 border-red-500 text-red-700' // Show error if selected wrong
                    : selectedOption === option
                    ? 'bg-sky-50 border-sky-400 text-sky-700 shadow-[0_2px_0_0_#38bdf8]'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 text-center">
            <p className="text-slate-500 text-lg mb-4">{currentQ.targetIdiom.meaningVi}</p>
            <p className="text-xl font-bold text-slate-700 mb-6">
              "{currentQ.targetIdiom.exampleEn.replace(new RegExp(currentQ.targetIdiom.idiom, 'i'), '________')}"
            </p>
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              disabled={feedback !== null}
              placeholder="Type the idiom here..."
              className="w-full p-4 rounded-xl border-2 border-slate-200 bg-slate-50 text-lg focus:outline-none focus:border-sky-400 focus:bg-white transition-colors"
            />
          </div>
        )}
      </div>

      {/* Footer Feedback */}
      <div className={`fixed bottom-0 left-0 md:left-64 lg:left-80 right-0 p-4 md:p-8 border-t-2 ${
        feedback === 'CORRECT' ? 'bg-green-100 border-green-200' : 
        feedback === 'INCORRECT' ? 'bg-red-100 border-red-200' : 'bg-white border-slate-200'
      }`}>
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          {feedback ? (
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                feedback === 'CORRECT' ? 'bg-green-500' : 'bg-red-500'
              } text-white`}>
                {feedback === 'CORRECT' ? <Check size={28} /> : <X size={28} />}
              </div>
              <div>
                <p className={`font-extrabold text-xl ${
                  feedback === 'CORRECT' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {feedback === 'CORRECT' ? 'Nicely done!' : 'Not quite right'}
                </p>
                {feedback === 'INCORRECT' && (
                  <p className="text-red-500 font-medium">Correct answer: {currentQ.targetIdiom.idiom}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="hidden md:block text-slate-400 font-bold uppercase tracking-wider">
              {/* Spacer text */}
              Good luck!
            </div>
          )}

          <Button 
            onClick={feedback ? handleNext : handleCheckAnswer}
            disabled={!feedback && (currentQ.type === 'MULTIPLE_CHOICE' ? !selectedOption : !textInput)}
            variant={feedback === 'INCORRECT' ? 'primary' : feedback === 'CORRECT' ? 'primary' : 'primary'}
            className={feedback === 'INCORRECT' ? '!bg-red-500 !shadow-[0_4px_0_0_#b91c1c]' : ''}
          >
            {feedback ? (currentIndex === questions.length - 1 ? 'Finish' : 'Next') : 'Check'}
          </Button>
        </div>
      </div>
      {/* Spacer for fixed footer */}
      <div className="h-32"></div>
    </div>
  );
};