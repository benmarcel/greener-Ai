
import React, { useEffect, useState } from 'react';
import type { Tip } from '../../types';
import { tipService } from '../../services/tipService';
import TipCard from './TipsCard';
import LoadingSpinner from '../common/LoadingSpinner';

interface TipListProps {
  category?: string;
  refreshKey?: number;
}

const TipList: React.FC<TipListProps> = ({
  category,
  refreshKey,
}) => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setPage(1);
    loadTips(1);
  }, [category, refreshKey]);

  const loadTips = async (pageNum: number = page) => {
    setLoading(true);

    try {
      const data = await tipService.getAllTips(pageNum, category);

      setTips((prev) =>
        pageNum === 1 ? data.tips : [...prev, ...data.tips]
      );

      setHasMore(pageNum < data.pagination.totalPages);
    } catch (error) {
      console.error('Error loading tips:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadTips(nextPage);
  };

  if (loading && page === 1) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4">
        <LoadingSpinner />
        <p className="text-body-sm text-light-on-surface-variant">
          Gathering community ideas...
        </p>
      </div>
    );
  }

  return (
    <section>
      {/* Results heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Community contributions
          </h2>

          <p className="mt-1 text-body-sm text-light-on-surface-variant">
            Practical ideas shared by the community.
          </p>
        </div>

        <span className="rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
          {tips.length} {tips.length === 1 ? 'contribution' : 'contributions'}
        </span>
      </div>

      {/* Tip cards */}
      {tips.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:gap-6">
          {tips.map((tip) => (
            <TipCard
              key={tip._id}
              tip={tip}
              onUpdate={() => loadTips(1)}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {tips.length === 0 && (
        <div className="rounded-2xl border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-light-secondary-container">
            <span className="material-symbols-outlined text-3xl text-light-primary">
              lightbulb
            </span>
          </div>

          <h3 className="mb-2 font-headline text-headline-md text-light-on-surface">
            Nothing here just yet.
          </h3>

          <p className="mx-auto max-w-md text-body-md leading-relaxed text-light-on-surface-variant">
            This space is waiting for useful ideas and practical
            experiences. Be the first to share something with the
            community.
          </p>
        </div>
      )}

      {/* Load more */}
      {hasMore && tips.length > 0 && (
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
                Load More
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

export default TipList;
