import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-md border-2 border-[#D9D2C6] p-6 sm:p-7 slide-up hover:shadow-xl hover:scale-[1.01] transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}
