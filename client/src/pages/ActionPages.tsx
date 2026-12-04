
import React, { useState } from 'react';
import ActionForm from '../components/actions/ActionForm';
import ActionList from '../components/actions/ActionList';
import Button from '../components/common/Button';

const ActionsPage: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setShowForm(false);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-light-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Page introduction */}
        <section className="mb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2">
                <span className="material-symbols-outlined text-lg text-light-primary">
                  eco
                </span>
                <span className="text-label-sm font-semibold uppercase tracking-wider text-light-primary">
                  Everyday impact
                </span>
              </div>

              <h1 className="font-headline text-headline-lg text-light-on-surface sm:text-display-lg">
                Small actions.
                <span className="text-light-primary"> Lasting impact.</span>
              </h1>

              <p className="mt-4 max-w-xl text-body-lg leading-relaxed text-light-on-surface-variant">
                Discover the practical steps people are taking to build
                a greener future. Share your own progress and inspire
                someone else to get started.
              </p>
            </div>

            <div className="shrink-0">
              <Button
                onClick={() => setShowForm(!showForm)}
                className="!inline-flex !items-center !justify-center !gap-2 !px-6 !py-3"
              >
                <span className="material-symbols-outlined text-lg">
                  {showForm ? 'arrow_back' : 'add'}
                </span>
                {showForm ? 'View Actions' : 'Log an Action'}
              </Button>
            </div>
          </div>
        </section>

        {/* Introductory banner */}
        {!showForm && (
          <section className="mb-10 grid gap-4 md:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-light-primary p-6 text-light-on-primary sm:p-8">
              <div>
                <span className="material-symbols-outlined mb-4 text-3xl">
                  volunteer_activism
                </span>

                <h2 className="max-w-lg font-headline text-headline-md">
                  Progress starts with what we do today.
                </h2>

                <p className="mt-3 max-w-lg text-body-md leading-relaxed opacity-85">
                  From planting trees to saving water, every
                  contribution is a step towards a healthier
                  environment.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex w-fit items-center gap-2 text-label-lg font-semibold transition-opacity hover:opacity-75"
              >
                Share your contribution
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-light-outline-variant/60 bg-light-secondary-container p-6 sm:p-8">
              <span className="material-symbols-outlined text-3xl text-light-primary">
                groups
              </span>

              <div>
                <h3 className="font-headline text-title-lg text-light-on-secondary-container">
                  Better together.
                </h3>

                <p className="mt-2 text-body-md leading-relaxed text-light-on-secondary-container">
                  Learn from other people's experiences and find
                  inspiration for your next sustainable action.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Form or action feed */}
        {showForm ? (
          <section className="mx-auto max-w-3xl">
            <ActionForm
              onSuccess={handleSuccess}
              onCancel={() => setShowForm(false)}
            />
          </section>
        ) : (
          <ActionList key={refreshKey} />
        )}
      </div>
    </main>
  );
};

export default ActionsPage;
