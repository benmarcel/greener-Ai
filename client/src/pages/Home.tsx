
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const capabilities = [
    {
      icon: 'smart_toy',
      title: 'AI-Powered Advice',
      description:
        'Get instant, personalized sustainability and gardening advice tailored to your climate and location.',
    },
    {
      icon: 'bar_chart',
      title: 'Track Your Impact',
      description:
        'Log your green actions, earn points, and see your real environmental impact with CO2 saved, water conserved, and more.',
    },
    {
      icon: 'public',
      title: 'Join the Community',
      description:
        'Share tips, learn from others, and see collective impact as we build a greener planet together.',
    },
  ];

  const focusAreas = [
    { icon: 'potted_plant', title: 'Soil Health' },
    { icon: 'agriculture', title: 'Sustainable Agriculture' },
    { icon: 'forest', title: 'Reforestation' },
    { icon: 'landscape', title: 'Land Rehabilitation' },
  ];

  return (
    <main
      id="top"
      className="flex-1 bg-light-surface text-light-on-surface font-body antialiased"
    >
      {/* Hero Section */}
      <section className="w-full border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">

          {/* Hero Image */}
          <div className="lg:col-span-5 lg:border-r border-light-outline-variant bg-light-surface-container-lowest flex items-end justify-center overflow-hidden min-h-105 lg:min-h-155">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrBoOGoGp94t59PCRz0WbWKdIvVx8keZHzkN8j3bRHzwa3qU2GOvPxAJKWb7ENk9t0af1SE3I2Kg3f2fQ97EMuJQlpQALxXj8IHKL9SVOKVsG9WIsjKhp83wc-CsHdrfUJSv5eB7-leFoXC-zVFAr17-3keP4eBsT7PSjIUutFiZ5boXFZO9aKXD2TnhDYcsdmMiq4I7TSzHLbC-aEYeAuOaj8su_8ot8KxSa38wsIOxCIJ7OHDyXsVOOjGE9A"
              alt="Moss-covered limestone sculpture with miniature trees"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Hero Content */}
          <div className="lg:col-span-7 relative flex flex-col justify-between px-6 py-12 lg:px-14 lg:py-16 gap-10">

            <div className="flex flex-col gap-6 max-w-2xl">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-3 self-start">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary">
                  <span className="material-symbols-outlined text-[16px]">
                    spa
                  </span>
                </span>

                <span className="font-label text-label-sm uppercase text-light-primary">
                  AI-Powered Sustainability Companion
                </span>
              </div>

              {/* Heading */}
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
                Greener AI,
                <br />
                Greener Planet.
              </h1>

              {/* Description */}
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Your AI-powered companion for sustainable living, gardening,
                and making a real environmental impact.
              </p>

              {/* Hero Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">

                {isAuthenticated ? (
                  <Link to="/dashboard">
                    <Button className="inline-flex items-center gap-4 px-6 py-3">
                      <span className="font-label text-label-lg uppercase">
                        Go to Dashboard
                      </span>

                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-light-primary">
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </span>
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/register">
                      <Button className="inline-flex items-center gap-4 px-6 py-3">
                        <span className="font-label text-label-lg uppercase">
                          Get Started
                        </span>

                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-light-primary">
                          <span className="material-symbols-outlined text-[16px]">
                            add
                          </span>
                        </span>
                      </Button>
                    </Link>

                    <Link to="/ai-chat">
                      <Button
                        variant="secondary"
                        className="inline-flex items-center justify-center px-6 py-3.5 font-label text-label-lg uppercase"
                      >
                        Try AI Assistant
                      </Button>
                    </Link>
                  </>
                )}

              </div>
            </div>

            {/* Floating Botanical Specimen Card */}
            <div className="flex justify-end">
              <article className="w-60 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5 flex flex-col gap-3 shadow-sm">

                <div className="w-full h-32 rounded bg-light-surface-container-low overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrBHb2Z13fH0kWtCrsQ4xQo9goPpAYYBWgpyj32YubhGYc5k9PkcESJ8VPkaWVgdVFwSW3Y4TNrZYAtpcrYbAQWLx06lDY7btKtqYgbFhwx-dOl6JJUjeZzcKnZhR-V1DoI37lVxOmoBhDtiuIyk4mfCTLgvQUWM4x11lVWGu77Zt7_kYUOVnN40O2Dv9cCDek7PnGMUx4h55E28xWzSuzx_kj1Cx7CTJ0weW34yIzzCB6MF4dk7JTKG-yzUwKKsNJtYCw"
                    alt="Concrete vessel with green moss and fern leaves"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-label text-label-sm uppercase text-light-on-surface">
                      Climate-Tailored
                    </p>

                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Eco Guidance
                    </p>
                  </div>

                  <Link
                    to="/ai-chat"
                    aria-label="Explore AI Assistant"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </article>
            </div>

          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section
        id="capabilities"
        className="w-full border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20 flex flex-col gap-12">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-light-primary">
                Platform Capabilities
              </span>

              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                What You Can Do with Greener AI
              </h2>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
              Practical intelligence for everyday climate action, personal
              gardens, and collective stewardship.
            </p>
          </div>

          {/* Capability Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                id={index === 2 ? 'community' : undefined}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 flex flex-col justify-between gap-8"
              >
                <header className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      {item.icon}
                    </span>
                  </span>

                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </header>

                <div className="flex flex-col gap-3">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {item.title}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Focus Areas Section */}
      <section
        id="focus-areas"
        className="w-full border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20 flex flex-col gap-12">

          <div className="flex flex-col gap-2 text-center items-center">
            <span className="font-label text-label-sm uppercase text-light-primary">
              Ecological Domains
            </span>

            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Focus Areas
            </h2>
          </div>

          {/* Focus Area Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {focusAreas.map((area) => (
              <article
                key={area.title}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-10 hover:bg-light-surface-container transition-colors duration-150"
              >
                <header className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container">
                    <span className="material-symbols-outlined text-[22px]">
                      {area.icon}
                    </span>
                  </span>

                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant">
                    arrow_outward
                  </span>
                </header>

                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {area.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="w-full bg-light-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-20 lg:py-24 flex flex-col items-center text-center gap-6">

          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Ready to Make a Difference?
          </h2>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Join thousands making the planet greener, one action at a time.
          </p>

          {!isAuthenticated && (
            <div className="pt-2">
              <Link to="/register">
                <Button className="inline-flex items-center gap-4 px-6 py-3">
                  <span className="font-label text-label-lg uppercase">
                    Join Greener AI Today
                  </span>

                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-light-primary">
                    <span className="material-symbols-outlined text-[16px]">
                      add
                    </span>
                  </span>
                </Button>
              </Link>
            </div>
          )}

        </div>
      </section>
    </main>
  );
};

export default Home;
