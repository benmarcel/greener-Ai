
import React from 'react';
import Chatbot from '../components/ai/Chatbot';

const AIChatPage: React.FC = () => {
  const features = [
    {
      icon: 'potted_plant',
      title: 'Gardening Insights',
      description:
        'Explore growing techniques, crop selection, and practical gardening advice for your environment.',
    },
    {
      icon: 'compost',
      title: 'Sustainable Living',
      description:
        'Discover everyday habits that help reduce waste and make better use of natural resources.',
    },
    {
      icon: 'public',
      title: 'Climate Awareness',
      description:
        'Understand environmental challenges and discover meaningful actions you can take.',
    },
  ];

  return (
    <main className="min-h-screen bg-light-surface py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Page introduction */}
        <section className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2">
            <span className="material-symbols-outlined text-lg text-light-primary">
              auto_awesome
            </span>
            <span className="text-label-sm font-semibold uppercase tracking-wider text-light-primary">
              Your sustainability companion
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl font-headline text-headline-lg text-light-on-surface sm:text-display-lg">
            Good questions lead to
            <span className="text-light-primary"> greener choices.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-light-on-surface-variant">
            Meet your AI-powered sustainability companion. Ask questions,
            explore new ideas, and get practical guidance for a more
            sustainable way of living.
          </p>
        </section>

        {/* Chat interface */}
        <section className="mx-auto max-w-4xl">
          <Chatbot />
        </section>
        

        {/* Closing note */}
        <div className="mt-12 border-t border-light-outline-variant/60 pt-6 text-center">
          <p className="text-body-sm text-light-on-surface-variant">
            Small steps. Better habits. A greener future.
          </p>
        </div>
      </div>
    </main>
  );
};

export default AIChatPage;
