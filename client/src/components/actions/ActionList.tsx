
import React, { useEffect, useState } from 'react';
import type { Action } from '../../types';
import { actionService } from '../../services/actionService';
import ActionCard from './ActionCard';
import LoadingSpinner from '../common/LoadingSpinner';

const ActionList: React.FC = () => {
  const [actions, setActions] = useState<Action[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadActions();
  }, [page]);

  const loadActions = async () => {
    setLoading(true);

    try {
      const data = await actionService.getAllActions(page);

      setActions((prev) =>
        page === 1 ? data.actions : [...prev, ...data.actions]
      );

      if (data.pagination.hasMore === undefined) {
        setHasMore(false);
      } else {
        setHasMore(data.pagination.hasMore);
      }
    } catch (error) {
      console.error('Error loading actions:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  if (loading && page === 1) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4">
        <LoadingSpinner />

        <p className="text-body-sm text-light-on-surface-variant">
          Gathering community contributions...
        </p>
      </div>
    );
  }

  return (
    <section>
      {/* Section heading */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-2 block text-label-sm font-semibold uppercase tracking-wider text-light-primary">
            From the community
          </span>

          <h2 className="font-headline text-headline-md text-light-on-surface">
            Actions making a difference.
          </h2>

          <p className="mt-2 text-body-md text-light-on-surface-variant">
            Explore the steps others are taking towards a greener future.
          </p>
        </div>

        <span className="rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
          {actions.length} {actions.length === 1 ? 'action' : 'actions'}
        </span>
      </div>

      {/* Action cards */}
      {actions.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:gap-6">
          {actions.map((action) => (
            <ActionCard key={action._id} action={action} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {actions.length === 0 && (
        <div className="rounded-2xl border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-light-secondary-container">
            <span className="material-symbols-outlined text-3xl text-light-primary">
              potted_plant
            </span>
          </div>

          <h3 className="mb-2 font-headline text-headline-md text-light-on-surface">
            Every movement starts somewhere.
          </h3>

          <p className="mx-auto max-w-md text-body-md leading-relaxed text-light-on-surface-variant">
            There are no community actions here yet. Be the first
            to share a contribution and inspire others to make a
            difference.
          </p>
        </div>
      )}

      {/* Load more */}
      {hasMore && actions.length > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-light-primary px-6 py-3 text-label-lg font-semibold text-light-primary transition-colors hover:bg-light-secondary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">
                  progress_activity
                </span>
                Loading...
              </>
            ) : (
              <>
                Load More Actions
                <span className="material-symbols-outlined">
                  expand_more
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
};

export default ActionList;
