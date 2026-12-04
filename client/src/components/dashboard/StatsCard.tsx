
import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  color?: string;
  subtitle?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  color = 'bg-light-primary text-light-on-primary',
  subtitle,
}) => {
  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 md:p-6 hover:border-light-primary transition-colors duration-surface-enter">
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {title}
          </p>

          <p className="font-headline text-headline-lg text-light-on-surface mt-4 break-words">
            {value}
          </p>

          {subtitle && (
            <p className="font-mono text-mono-md text-light-primary mt-2">
              {subtitle}
            </p>
          )}
        </div>

        <div className={`${color} shrink-0 w-12 h-12 rounded-full flex items-center justify-center`}>
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
            {icon}
          </span>
        </div>

      </div>
    </div>
  );
};

export default StatsCard;
