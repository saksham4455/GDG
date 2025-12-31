import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  loading?: boolean;
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  disabled = false,
  size = 'md',
  className = '',
  loading = false,
}: ButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  };

  const baseStyles = 'rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center';

  const variants = {
    primary: 'bg-[#8C7864] text-white hover:bg-[#4E4034] focus:ring-[#B7A996] shadow-sm hover:shadow-md',
    secondary: 'bg-[#D9D2C6] text-[#4E4034] hover:bg-[#B7A996] focus:ring-[#8C7864] shadow-sm hover:shadow-md',
    outline: 'border-2 border-[#B7A996] text-[#8C7864] hover:border-[#8C7864] hover:bg-[#F5F2EC] focus:ring-[#B7A996]',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm hover:shadow-md',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${!disabled && !loading ? 'hover:shadow-lg active:scale-[0.98]' : ''} ${className}`}
      aria-disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
