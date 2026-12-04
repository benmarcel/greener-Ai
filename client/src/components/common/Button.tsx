
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  fullWidth = false,
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    px-6 py-3 rounded-md
    font-label font-semibold
    transition-colors duration-200
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-primary
  `;

  const variantStyles = {
    primary: `
      bg-light-primary text-white
      hover:bg-light-primary/90
    `,
    secondary: `
      bg-light-secondary-container text-light-on-surface
      hover:bg-light-secondary-container/80
    `,
    outline: `
      border border-light-outline-variant
      bg-transparent text-light-on-surface
      hover:bg-light-surface-container
    `,
    danger: `
      bg-red-600 text-white
      hover:bg-red-700
    `,
  };

  const disabledStyles = `
    opacity-50 cursor-not-allowed
    pointer-events-none
  `;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${disabled ? disabledStyles : ''}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
