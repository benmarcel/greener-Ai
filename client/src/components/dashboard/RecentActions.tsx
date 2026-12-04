
import React from 'react';
import { Link } from 'react-router-dom';
import type { Action } from '../../types';

interface RecentActionsProps {
  actions: Action[];
}

const RecentActions: React.FC<RecentActionsProps> = ({ actions }) => {
  const getActionIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      planting: 'potted_plant',
      composting: 'compost',
      recycling: 'recycling',
      water_saving: 'water_drop',
    };

    return icons[type] || 'task_alt';
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-7">

      <div className="flex items-center justify-between gap-4 mb-7">
        <div>
          <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
            Your activity
          </p>

          <h3 className="font-headline text-headline-md text-light-on-surface">
            Recent actions
          </h3>
        </div>

        <span className="material-symbols-outlined text-2xl text-light-primary">
          history
        </span>
      </div>

      {actions.length === 0 ? (
        <div className="text-center py-10">
          <span className="material-symbols-outlined text-4xl text-light-outline">
            eco
          </span>

          <p className="font-title text-title-md text-light-on-surface mt-3">
            Your journey starts here.
          </p>

          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            Start logging your green activities to see your progress.
          </p>

          <Link
            to="/actions/new"
            className="inline-flex items-center gap-2 mt-5 font-label text-label-sm uppercase text-light-primary hover:underline"
          >
            Log your first action
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-light-outline-variant">
          {actions.map((action) => (
            <div
              key={action._id}
              className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
            >

              {/* Action Icon */}
              <div className="w-11 h-11 shrink-0 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">
                  {getActionIcon(action.actionType)}
                </span>
              </div>

              {/* Action Details */}
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface">
                  {action.title}
                </p>

                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  {action.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">
                      calendar_today
                    </span>
                    {formatDate(action.date)}
                  </span>

                  <span className="font-mono text-label-sm text-light-primary">
                    +{action.points} pts
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
};

export default RecentActions;
