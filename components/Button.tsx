import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-dental-600 hover:bg-dental-700 text-white focus:ring-dental-500 shadow-lg shadow-dental-200",
    secondary: "bg-mint-500 hover:bg-mint-600 text-white focus:ring-mint-500 shadow-lg shadow-mint-100",
    outline: "border-2 border-dental-200 hover:border-dental-400 text-dental-700 hover:bg-dental-50",
  };

  const sizes = "py-3 px-8 text-sm md:text-base";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};