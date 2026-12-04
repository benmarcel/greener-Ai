
import React from 'react';
import type { Action, User } from '../../types';

interface ActionCardProps {
  action: Action;
}

const ActionCard: React.FC<ActionCardProps> = ({ action }) => {
  const actionIcons: Record<string, string> = {
    planting: 'potted_plant',
    composting: 'compost',
    recycling: 'recycling',
    water_saving: 'water_drop',
  };

  const actionLabels: Record<string, string> = {
    planting: 'Planting',
    composting: 'Composting',
    recycling: 'Recycling',
    water_saving: 'Water Saving',
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const user = action.userId as User;

  const metrics = [
    {
      icon: 'co2',
      value: action.impactMetric.co2Saved,
      label: 'kg CO₂ saved',
    },
    {
      icon: 'water_drop',
      value: action.impactMetric.waterSaved,
      label: 'L water saved',
    },
    {
      icon: 'park',
      value: action.impactMetric.treesPlanted,
      label: 'trees planted',
    },
  ].filter((metric) => metric.value > 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Category and points */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
            <span className="material-symbols-outlined text-base">
              {actionIcons[action.actionType] || 'task_alt'}
            </span>

            {actionLabels[action.actionType] || action.actionType}
          </div>

          <span className="shrink-0 rounded-full bg-light-primary px-3 py-1.5 text-label-sm font-semibold text-light-on-primary">
            +{action.points} pts
          </span>
        </div>

        {/* Title and author */}
        <div className="mb-4">
          <h3 className="mb-3 font-headline text-title-lg text-light-on-surface">
            {action.title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-body-sm text-light-on-surface-variant">
            <span className="material-symbols-outlined text-lg">
              account_circle
            </span>

            <span className="font-medium text-light-on-surface">
              {typeof user === 'object' ? user.name : 'User'}
            </span>

            <span className="text-light-outline">·</span>

            <time dateTime={new Date(action.date).toISOString()}>
              {formatDate(action.date)}
            </time>
          </div>
        </div>

        {/* Description */}
        <p className="mb-5 whitespace-pre-wrap text-body-md leading-relaxed text-light-on-surface-variant">
          {action.description}
        </p>

        {/* Optional image */}
        {action.imageUrl && (
          <div className="mb-5 overflow-hidden rounded-xl bg-light-surface-container">
            <img
              src={action.imageUrl}
              alt={action.title}
              loading="lazy"
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}

        {/* Impact metrics */}
        {metrics.length > 0 && (
          <div className="mt-auto rounded-xl bg-light-surface-container p-4">
            <p className="mb-3 text-label-sm font-semibold uppercase tracking-wider text-light-on-surface-variant">
              Environmental impact
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg text-light-primary">
                    {metric.icon}
                  </span>

                  <span className="text-body-sm font-semibold text-light-on-surface">
                    {metric.value} {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Verification footer */}
      {action.verified && (
        <div className="flex items-center gap-2 border-t border-light-outline-variant/60 bg-light-secondary-container/50 px-5 py-3 sm:px-6">
          <span className="material-symbols-outlined text-lg text-light-primary">
            verified
          </span>

          <span className="text-label-sm font-semibold text-light-on-secondary-container">
            Verified contribution
          </span>
        </div>
      )}
    </article>
  );
};

export default ActionCard;
