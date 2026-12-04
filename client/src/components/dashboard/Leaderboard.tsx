
import React, { useEffect, useState } from 'react';
import type { LeaderboardUser } from '../../types';
import { dashboardService } from '../../services/dashboardService';
import LoadingSpinner from '../common/LoadingSpinner';

const Leaderboard: React.FC = () => {
  const [leaders, setLeaders] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const data = await dashboardService.getLeaderboard(10);
      setLeaders(data);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6">

      <div className="mb-7">
        <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
          Community recognition
        </p>

        <h3 className="font-headline text-headline-md text-light-on-surface">
          Top contributors
        </h3>

        <p className="font-body text-body-md text-light-on-surface-variant mt-2">
          Members making a difference through their actions.
        </p>
      </div>

      {leaders.length === 0 ? (
        <div className="py-10 text-center">
          <span className="material-symbols-outlined text-3xl text-light-outline">
            leaderboard
          </span>

          <p className="font-body text-body-md text-light-on-surface-variant mt-3">
            No contributors to display yet.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {leaders.map((leader, index) => (
            <div
              key={leader._id}
              className="flex items-center justify-between gap-3 py-4 border-b border-light-outline-variant last:border-b-0"
            >

              <div className="flex items-center gap-3 min-w-0">

                {/* Ranking Position */}
                <div
                  className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-mono text-mono-md ${
                    index === 0
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Contributor Details */}
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {leader.name}
                  </p>

                  <p className="font-body text-label-sm text-light-on-surface-variant truncate mt-1">
                    {leader.location}
                  </p>
                </div>

              </div>

              {/* Points and Level */}
              <div className="text-right shrink-0">
                <p className="font-mono text-mono-md text-light-primary">
                  {leader.points} pts
                </p>

                <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  Level {leader.level}
                </p>
              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
};

export default Leaderboard;
