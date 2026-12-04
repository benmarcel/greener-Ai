
import React from 'react';

const marketplaceCategories = [
  {
    icon: 'compost',
    title: 'Compost Bins',
    description: 'Turn everyday organic waste into useful compost.',
  },
  {
    icon: 'grass',
    title: 'Organic Seeds',
    description: 'Discover seeds for healthier, more sustainable gardens.',
  },
  {
    icon: 'science',
    title: 'Soil Testing Kits',
    description: 'Understand your soil and make informed growing decisions.',
  },
  {
    icon: 'water',
    title: 'Smart Irrigation',
    description: 'Explore tools that help you use water more efficiently.',
  },
  {
    icon: 'recycling',
    title: 'Upcycled Products',
    description: 'Give discarded materials a second life through useful products.',
  },
  {
    icon: 'eco',
    title: 'Eco Essentials',
    description: 'Find practical products for more sustainable everyday living.',
  },
];

const MarketPlace: React.FC = () => {
  return (
    <main className="min-h-screen bg-light-surface px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Hero section */}
        <section className="relative overflow-hidden rounded-3xl border border-light-outline-variant bg-light-secondary-container/40 px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
          {/* Decorative elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-light-primary/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-light-primary/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2 font-mono text-mono-md uppercase tracking-wider text-light-primary">
              <span className="material-symbols-outlined text-lg">
                storefront
              </span>
              Greener AI Marketplace
            </span>

            <h1 className="font-serif text-display-lg-mobile font-semibold leading-tight tracking-tight text-light-on-surface sm:text-display-lg">
              Good choices deserve
              <span className="block italic text-light-primary">
                better places to shop.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-body-lg text-light-on-surface-variant">
              We’re building a marketplace for practical, eco-friendly
              products that make sustainable living easier for individuals,
              gardeners, and local communities.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-light-primary px-4 py-2 text-label-lg font-semibold text-white">
              <span className="material-symbols-outlined text-lg">
                schedule
              </span>
              Coming Soon
            </div>

            <button
              type="button"
              disabled
              className="mt-8 inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-light-primary px-6 py-3.5 text-label-lg font-semibold text-white opacity-70 shadow-sm"
              title="Marketplace notifications are not available yet"
            >
              Notify Me When Live
              <span className="material-symbols-outlined text-lg">
                notifications
              </span>
            </button>

            <p className="mt-3 text-label-sm text-light-on-surface-variant">
              Marketplace notifications will be available soon.
            </p>
          </div>
        </section>

        {/* Categories section */}
        <section className="py-16 sm:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-mono-md uppercase tracking-wider text-light-primary">
                What we're preparing
              </span>
              <h2 className="mt-3 font-serif text-headline-lg-mobile font-semibold text-light-on-surface sm:text-headline-lg">
                Explore what's coming
              </h2>
              <p className="mt-3 max-w-xl text-body-md text-light-on-surface-variant">
                A growing collection of products designed to support
                responsible consumption and everyday sustainability.
              </p>
            </div>

            <span className="text-label-lg text-light-on-surface-variant">
              06 product categories
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {marketplaceCategories.map((category, index) => (
              <article
                key={category.title}
                className="group rounded-2xl border border-light-outline-variant bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-light-primary/40 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-secondary-container text-light-primary">
                    <span className="material-symbols-outlined text-2xl">
                      {category.icon}
                    </span>
                  </div>

                  <span className="font-mono text-mono-md text-light-on-surface-variant">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-title-lg font-semibold text-light-on-surface">
                  {category.title}
                </h3>

                <p className="mt-2 text-body-md leading-relaxed text-light-on-surface-variant">
                  {category.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-label-lg font-medium text-light-primary">
                  <span>Coming to the marketplace</span>
                  <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing banner */}
        <section className="mb-8 rounded-2xl bg-light-primary px-6 py-10 text-center sm:px-12 sm:py-14">
          <span className="material-symbols-outlined text-4xl text-white/80">
            diversity_3
          </span>

          <h2 className="mt-4 font-serif text-headline-lg-mobile font-semibold text-white sm:text-headline-lg">
            Better products. A healthier planet.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-body-md text-white/80">
            Our goal is to connect people with products and resources that
            make sustainable choices more accessible.
          </p>
        </section>
      </div>
    </main>
  );
};

export default MarketPlace;