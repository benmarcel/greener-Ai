
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dashboardService } from '../services/dashboardService';
import type { DashboardStats, CommunityStats } from '../types';

import StatsCard from '../components/dashboard/StatsCard';
import ImpactChart from '../components/dashboard/ImpactChart';
import Leaderboard from '../components/dashboard/Leaderboard';
import RecentActions from '../components/dashboard/RecentActions';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [communityStats, setCommunityStats] = useState<CommunityStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [userStats, commStats] = await Promise.all([
        dashboardService.getUserStats(),
        dashboardService.getCommunityStats(),
      ]);

      setStats(userStats);
      setCommunityStats(commStats);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-surface flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-light-surface py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Welcome Header */}
        <section className="mb-10 lg:mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <div>
              <p className="font-mono text-mono-md uppercase text-light-primary mb-3">
                Your sustainability overview
              </p>

              <h1 className="font-headline text-headline-lg md:text-display-lg text-light-on-surface tracking-tight">
                Welcome back, {user?.name}.
              </h1>

              <p className="font-body text-body-md text-light-on-surface-variant mt-3 max-w-xl">
                Here's a look at the positive environmental impact you've
                created so far. Keep making every action count.
              </p>
            </div>

            <Link
              to="/actions/new"
              className="inline-flex items-center justify-center gap-3 bg-light-primary text-light-on-primary px-5 py-3 rounded-md font-label text-label-sm uppercase hover:bg-light-primary/90 transition-colors duration-state-change"
            >
              Log an action
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Your progress
            </h2>

            <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
              Personal statistics
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Total Points"
              value={stats?.stats.totalPoints || 0}
              icon="stars"
              color="bg-light-secondary-container text-light-on-secondary-container"
              subtitle={`Level ${stats?.stats.level || 1}`}
            />

            <StatsCard
              title="Actions Logged"
              value={stats?.stats.totalActions || 0}
              icon="task_alt"
              color="bg-light-primary-container text-light-on-primary-container"
            />

            <StatsCard
              title="Tips Shared"
              value={stats?.stats.totalTips || 0}
              icon="lightbulb"
              color="bg-light-tertiary-container text-light-on-tertiary-container"
            />

            <StatsCard
              title="CO₂ Saved"
              value={`${stats?.stats.totalImpact.co2Saved || 0} kg`}
              icon="public"
              color="bg-light-secondary-container text-light-on-secondary-container"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <ImpactChart
              co2Saved={stats?.stats.totalImpact.co2Saved || 0}
              waterSaved={stats?.stats.totalImpact.waterSaved || 0}
              treesPlanted={stats?.stats.totalImpact.treesPlanted || 0}
            />

            <RecentActions actions={stats?.recentActions || []} />
          </div>

          {/* Right Column */}
          <div>
            <Leaderboard />
          </div>
        </section>

        {/* Community Impact */}
        <section className="bg-light-primary text-light-on-primary rounded-xl p-7 md:p-10 mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-label-sm uppercase text-light-on-primary/70 mb-2">
                Beyond individual action
              </p>

              <h2 className="font-headline text-headline-lg">
                Collective impact.
              </h2>

              <p className="font-body text-body-md text-light-on-primary/75 mt-2 max-w-lg">
                Small individual choices become meaningful change when a
                community works together.
              </p>
            </div>

            <span className="material-symbols-outlined text-5xl opacity-70">
              diversity_3
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-t border-light-on-primary/25 pt-4">
              <p className="font-headline text-headline-lg md:text-display-lg">
                {communityStats?.totalUsers || 0}
              </p>
              <p className="font-label text-label-sm uppercase text-light-on-primary/70 mt-2">
                Active Members
              </p>
            </div>

            <div className="border-t border-light-on-primary/25 pt-4">
              <p className="font-headline text-headline-lg md:text-display-lg">
                {communityStats?.totalActions || 0}
              </p>
              <p className="font-label text-label-sm uppercase text-light-on-primary/70 mt-2">
                Actions Taken
              </p>
            </div>

            <div className="border-t border-light-on-primary/25 pt-4">
              <p className="font-headline text-headline-lg md:text-display-lg">
                {communityStats?.communityImpact.co2Saved || 0}
              </p>
              <p className="font-label text-label-sm uppercase text-light-on-primary/70 mt-2">
                KG CO₂ Saved
              </p>
            </div>

            <div className="border-t border-light-on-primary/25 pt-4">
              <p className="font-headline text-headline-lg md:text-display-lg">
                {communityStats?.communityImpact.treesPlanted || 0}
              </p>
              <p className="font-label text-label-sm uppercase text-light-on-primary/70 mt-2">
                Trees Planted
              </p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <div className="mb-6">
            <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
              Keep the momentum
            </p>

            <h2 className="font-headline text-headline-lg text-light-on-surface">
              What would you like to do next?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <Link
              to="/actions/new"
              className="group flex flex-col justify-between min-h-52 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 hover:border-light-primary transition-colors duration-surface-enter"
            >
              <span className="material-symbols-outlined text-3xl text-light-primary">
                add_task
              </span>

              <div className="mt-8">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Log an action
                </h3>

                <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                  Record your green activities and earn points.
                </p>

                <span className="material-symbols-outlined text-xl text-light-primary mt-4 group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </Link>

            <Link
              to="/ai-chat"
              className="group flex flex-col justify-between min-h-52 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 hover:border-light-primary transition-colors duration-surface-enter"
            >
              <span className="material-symbols-outlined text-3xl text-light-primary">
                cognition
              </span>

              <div className="mt-8">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Ask AI Assistant
                </h3>

                <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                  Get practical sustainability advice.
                </p>

                <span className="material-symbols-outlined text-xl text-light-primary mt-4 group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </Link>

            <Link
              to="/community"
              className="group flex flex-col justify-between min-h-52 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 hover:border-light-primary transition-colors duration-surface-enter"
            >
              <span className="material-symbols-outlined text-3xl text-light-primary">
                forum
              </span>

              <div className="mt-8">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Community tips
                </h3>

                <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                  Share ideas and learn from others.
                </p>

                <span className="material-symbols-outlined text-xl text-light-primary mt-4 group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </Link>

          </div>
        </section>

      </div>
    </main>
  );
};

export default Dashboard;
