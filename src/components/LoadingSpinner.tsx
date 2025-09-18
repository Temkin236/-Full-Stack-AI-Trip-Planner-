import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  return (
    <div className="relative">
      <div className={`animate-spin rounded-full border-4 border-gray-200 border-t-primary-500 border-r-secondary-500 ${sizeClasses[size]} ${className} shadow-glow`} />
      <div className={`absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-accent-400 ${sizeClasses[size]} opacity-60`} style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
    </div>
  );
}