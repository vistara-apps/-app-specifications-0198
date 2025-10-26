import React from 'react';

const variants = {
  primary: 'bg-primary hover:bg-primary/90 text-white shadow-button',
  secondary: 'bg-surface hover:bg-gray-700 text-text-primary border border-gray-600',
  ghost: 'hover:bg-gray-800 text-text-secondary hover:text-text-primary',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
  danger: 'bg-error hover:bg-error/90 text-white',
  link: 'text-primary hover:text-primary/80 underline-offset-4 hover:underline',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-150
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}