
import React from 'react';

interface ImpactChartProps {
  co2Saved: number;
  waterSaved: number;
  treesPlanted: number;
}

const ImpactChart: React.FC<ImpactChartProps> = ({
  co2Saved,
  waterSaved,
  treesPlanted,
}) => {
  const impacts = [
    {
      label: 'CO₂ Saved',
      value: co2Saved,
      unit: 'kg',
      percentage: Math.min((co2Saved / 100) * 100, 100),
      icon: 'public',
    },
    {
      label: 'Water Saved',
      value: waterSaved,
      unit: 'L',
      percentage: Math.min((waterSaved / 500) * 100, 100),
      icon: 'water_drop',
    },
    {
      label: 'Trees Planted',
      value: treesPlanted,
      unit: '',
      percentage: Math.min((treesPlanted / 50) * 100, 100),
      icon: 'park',
    },
  ];

  return (
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-7">

      <div className="mb-8">
        <p className="font-mono text-label-sm uppercase text-light-primary mb-2">
          Measurable progress
        </p>

        <h3 className="font-headline text-headline-md text-light-on-surface">
          Your environmental impact
        </h3>

        <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
          A look at the difference your activities are making.
        </p>
      </div>

      <div className="space-y-8">
        {impacts.map((impact) => (
          <div key={impact.label}>

            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-xl text-light-primary">
                  {impact.icon}
                </span>

                <span className="font-label text-label-lg text-light-on-surface">
                  {impact.label}
                </span>
              </div>

              <span className="font-mono text-mono-md text-light-primary shrink-0">
                {impact.value} {impact.unit}
              </span>
            </div>

            <div
              className="w-full h-2 bg-light-surface-container-high rounded-full overflow-hidden"
              role="progressbar"
              aria-label={impact.label}
              aria-valuenow={Math.min(impact.percentage, 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-light-primary rounded-full transition-all duration-500"
                style={{ width: `${impact.percentage}%` }}
              />
            </div>

          </div>
        ))}
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant mt-8 pt-5 border-t border-light-outline-variant">
        Your everyday choices contribute to a healthier environment.
      </p>

    </section>
  );
};

export default ImpactChart;
