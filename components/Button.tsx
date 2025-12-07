import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold py-3 px-6 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-green-500 text-white shadow-[0_4px_0_0_#15803d] hover:bg-green-400 active:shadow-none active:translate-y-[4px]",
    secondary: "bg-sky-500 text-white shadow-[0_4px_0_0_#0369a1] hover:bg-sky-400 active:shadow-none active:translate-y-[4px]",
    outline: "bg-white border-2 border-slate-200 text-slate-500 shadow-[0_4px_0_0_#e2e8f0] hover:bg-slate-50 active:shadow-none active:translate-y-[4px]",
    ghost: "bg-transparent text-slate-500 hover:bg-slate-100"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};