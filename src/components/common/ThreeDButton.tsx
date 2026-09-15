import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ThreeDButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  variant?: 'primary' | 'secondary' | 'magenta' | 'cyan';
  showArrow?: boolean;
  icon?: React.ReactNode;
}

export const ThreeDButton: React.FC<ThreeDButtonProps> = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  variant = 'primary',
  showArrow = true,
  icon
}) => {
  if (variant === 'secondary') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`btn-3d-carbon text-xs font-semibold tracking-wide px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 select-none ${className}`}
      >
        {icon}
        <span>{children}</span>
        {showArrow && <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />}
      </button>
    );
  }

  if (variant === 'magenta') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`btn-3d-magenta text-xs font-bold tracking-wide px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 select-none ${className}`}
      >
        {icon}
        <span>{children}</span>
        {showArrow && <ArrowUpRight className="w-3.5 h-3.5 text-white" />}
      </button>
    );
  }

  if (variant === 'cyan') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`btn-3d-cyan text-xs font-bold tracking-wide px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 select-none ${className}`}
      >
        {icon}
        <span>{children}</span>
        {showArrow && <ArrowUpRight className="w-3.5 h-3.5 text-[#05141D]" />}
      </button>
    );
  }

  // Default: Solid Stark White Button with 3D Depth
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-3d-white text-xs font-bold tracking-wide px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 select-none ${className}`}
    >
      {icon}
      <span>{children}</span>
      {showArrow && <ArrowUpRight className="w-3.5 h-3.5 text-black" />}
    </button>
  );
};

