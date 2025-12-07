
import React, { useState } from 'react';
import { Facebook, Mail, ArrowRight } from 'lucide-react';
import { Button } from './Button';

interface LoginViewProps {
  onLogin: (provider: 'google' | 'facebook' | 'guest') => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleLogin = (provider: 'google' | 'facebook' | 'guest') => {
    setIsLoading(provider);
    // Simulate network delay
    setTimeout(() => {
      onLogin(provider);
      setIsLoading(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border-2 border-slate-100">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-green-500 tracking-tight mb-2">IdiomLingo</h1>
          <p className="text-slate-500 font-medium text-lg">Master English slang the fun way.</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLogin('google')}
            disabled={!!isLoading}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-700 font-bold py-3 px-6 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 disabled:opacity-50"
          >
            {isLoading === 'google' ? (
              <span className="animate-spin">⏳</span>
            ) : (
              <span className="flex items-center gap-2">
                 {/* Google G Logo Proxy */}
                 <span className="font-extrabold text-blue-500">G</span>
                 <span>Continue with Google</span>
              </span>
            )}
          </button>

          <button
            onClick={() => handleLogin('facebook')}
            disabled={!!isLoading}
            className="w-full flex items-center justify-center gap-3 bg-[#1877F2] text-white font-bold py-3 px-6 rounded-2xl shadow-[0_4px_0_0_#0C63D4] hover:bg-[#166fe5] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50"
          >
            {isLoading === 'facebook' ? (
              <span className="animate-spin text-white">⏳</span>
            ) : (
              <>
                <Facebook size={20} fill="currentColor" />
                <span>Continue with Facebook</span>
              </>
            )}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-400 font-bold">OR</span>
            </div>
          </div>

          <Button 
            variant="ghost" 
            fullWidth 
            onClick={() => handleLogin('guest')}
            className="text-slate-400 hover:text-slate-600"
          >
            I'll create an account later
          </Button>
        </div>
      </div>
      
      <p className="mt-8 text-slate-400 text-sm font-semibold text-center max-w-xs">
        By logging in, you agree to become the coolest English speaker in your group of friends.
      </p>
    </div>
  );
};
