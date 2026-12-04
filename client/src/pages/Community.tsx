
import React, { useState } from 'react';
import TipForm from '../components/tips/TipsForm';
import TipList from '../components/tips/TipsList';
import Button from '../components/common/Button';

const Community: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);

  const categories = [
    { value: '', label: 'All Tips', icon: 'auto_stories' },
    { value: 'soil', label: 'Soil Health', icon: 'grass' },
    { value: 'composting', label: 'Composting', icon: 'compost' },
    { value: 'pests', label: 'Pest Control', icon: 'pest_control' },
    { value: 'climate', label: 'Climate Action', icon: 'public' },
    { value: 'water', label: 'Water Conservation', icon: 'water_drop' },
  ];

  const handleSuccess = () => {
    setShowForm(false);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-light-surface py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Community Header */}
        <section className="mb-12">
          <div className="grid lg:grid-cols-12 gap-8 items-end">

            <div className="lg:col-span-8">
              <p className="font-mono text-label-sm uppercase text-light-primary mb-4">
                Knowledge grows when shared
              </p>

              <h1 className="font-headline text-headline-lg md:text-display-lg text-light-on-surface tracking-tight max-w-3xl">
                Better ideas.
                <span className="text-light-primary"> Greener living.</span>
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant mt-5 max-w-2xl">
                Explore practical sustainability tips, exchange experiences,
                and learn from a community working towards a healthier
                environment.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                onClick={() => setShowForm((prev) => !prev)}
                className="!px-6 !py-3 !rounded-md"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">
                    {showForm ? 'arrow_back' : 'add'}
                  </span>

                  {showForm ? 'Explore Tips' : 'Share a Tip'}
                </span>
              </Button>
            </div>

          </div>
        </section>

        {/* Community Introduction Banner */}
        {!showForm && (
          <section className="grid md:grid-cols-3 gap-4 mb-12">

            <div className="md:col-span-2 bg-light-primary text-light-on-primary rounded-xl p-7 md:p-9 flex flex-col justify-between min-h-52">
              <span className="material-symbols-outlined text-4xl opacity-80">
                diversity_3
              </span>

              <div className="mt-8">
                <p className="font-mono text-label-sm uppercase text-light-on-primary/70 mb-2">
                  Community knowledge
                </p>

                <h2 className="font-headline text-headline-lg">
                  Every shared idea can inspire change.
                </h2>

                <p className="font-body text-body-md text-light-on-primary/75 mt-3 max-w-xl">
                  Your experience could help someone make a more sustainable
                  choice. Share what works and learn from others.
                </p>
              </div>
            </div>

            <div className="bg-light-secondary-container rounded-xl p-7 flex flex-col justify-between min-h-52">
              <span className="material-symbols-outlined text-4xl text-light-on-secondary-container">
                lightbulb
              </span>

              <div className="mt-8">
                <p className="font-mono text-label-sm uppercase text-light-on-secondary-container/70 mb-2">
                  Have something useful?
                </p>

                <h3 className="font-headline text-headline-md text-light-on-secondary-container">
                  Put your knowledge to work.
                </h3>

                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-2 mt-4 font-label text-label-sm uppercase text-light-on-secondary-container hover:underline"
                >
                  Contribute a tip
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

          </section>
        )}

        {/* Category Filter */}
        <section className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
            <div>
              <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
                Browse the collection
              </p>

              <h2 className="font-headline text-headline-md text-light-on-surface">
                Explore by category
              </h2>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              Find ideas that matter to you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const isActive =
                selectedCategory === (cat.value || undefined);

              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(cat.value || undefined)
                  }
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-md border font-label text-label-sm transition-colors duration-state-change ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">
                    {cat.icon}
                  </span>

                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-light-outline-variant mb-10" />

        {/* Tip Submission Form or Tip List */}
        {showForm ? (
          <section className="max-w-3xl mx-auto">
            <div className="mb-7">
              <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
                Community contribution
              </p>

              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Share what you've learned.
              </h2>

              <p className="font-body text-body-md text-light-on-surface-variant mt-3">
                Help others discover practical ways to live more sustainably.
              </p>
            </div>

            <TipForm
              onSuccess={handleSuccess}
              onCancel={() => setShowForm(false)}
            />
          </section>
        ) : (
          <section>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Community tips
              </h2>

              <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                Shared knowledge
              </span>
            </div>

            <TipList
              category={selectedCategory}
              refreshKey={refreshKey}
            />
          </section>
        )}

      </div>
    </main>
  );
};

export default Community;
