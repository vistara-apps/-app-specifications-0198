import React from 'react';

const variants = {
  default: 'bg-surface border border-gray-800 shadow-card',
  minimal: 'bg-surface/50',
};

export function Card({ children, variant = 'default', className = '', ...props }) {
  return (
    <div
      className={`
        rounded-lg p-6
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}