import React from 'react';

const variants = {
  text: 'text',
  number: 'number',
  email: 'email',
  password: 'password',
};

export function Input({ 
  label, 
  type = 'text', 
  className = '', 
  error,
  ...props 
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        type={variants[type] || type}
        className={`
          block w-full rounded-lg border px-3 py-2 text-text-primary placeholder-text-secondary
          bg-surface border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary
          transition-colors duration-150
          ${error ? 'border-error focus:border-error focus:ring-error' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  );
}