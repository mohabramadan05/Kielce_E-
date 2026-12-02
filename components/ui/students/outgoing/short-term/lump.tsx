import React from "react";

type Band = {
  label: string;
  green?: number;
  standard?: number;
};

const DATA: Band[] = [
  { label: "10–99 km", standard: 23 },
  { label: "100–499 km", green: 210, standard: 180 },
  { label: "500–1999 km", green: 320, standard: 275 },
  { label: "2000–2999 km", green: 410, standard: 360 },
  { label: "3000–3999 km", green: 610, standard: 530 },
  { label: "4000–7999 km", standard: 820 },
  { label: "8000 km+", standard: 1500 },
];

const MAX_VALUE = 1500;
const CHART_HEIGHT_PX = 280;

type BarProps = {
  value: number;
  variant: "green" | "standard";
};

const barColor = {
  green: "bg-[#2e9b5b]",
  standard: "bg-[#103f6e]",
};

const textColor = {
  green: "text-[#2e9b5b]",
  standard: "text-[#103f6e]",
};

function Bar({ value, variant }: BarProps) {
  // Height is data-driven, so it is set inline rather than with a Tailwind class.
  const heightPx = (value / MAX_VALUE) * CHART_HEIGHT_PX;

  return (
    <div className="flex w-5 flex-col items-center sm:w-12">
      <span
        className={`mb-1 whitespace-nowrap text-xs font-bold sm:text-sm ${textColor[variant]}`}
      >
        {value}€
      </span>
      <div
        className={`w-full rounded ${barColor[variant]}`}
        style={{ height: heightPx }}
      />
    </div>
  );
}

function Empty() {
  return <div className="w-5 sm:w-12" />;
}

function Legend() {
  return (
    <div className="mb-6 flex flex-wrap gap-4 sm:gap-6">
      <div className="flex items-center gap-2 text-sm font-bold text-[#2e9b5b] sm:text-base">
        <span className="inline-block h-3 w-3 rounded-full bg-[#2e9b5b]" />
        Green travel
      </div>
      <div className="flex items-center gap-2 text-sm font-bold text-[#103f6e] sm:text-base">
        <span className="inline-block h-3 w-3 rounded-full bg-[#103f6e]" />
        Standard
      </div>
    </div>
  );
}

export default function GreenTravelChart() {
  return (
    <div className="w-full p-4 font-sans sm:p-10">
      <Legend />

      {/* On small screens the chart keeps a minimum width and scrolls sideways. */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[640px] sm:min-w-0">
          <div className="flex items-end border-b-2 border-slate-200">
            {DATA.map((band) => (
              <div
                key={band.label}
                className="flex h-[320px] min-w-0 flex-1 flex-col justify-end"
              >
                <div className="flex items-end justify-center gap-1 sm:gap-1.5">
                  {band.green !== undefined ? (
                    <Bar value={band.green} variant="green" />
                  ) : (
                    <Empty />
                  )}
                  {band.standard !== undefined ? (
                    <Bar value={band.standard} variant="standard" />
                  ) : (
                    <Empty />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex">
            {DATA.map((band) => (
              <span
                key={band.label}
                className="min-w-0 flex-1 break-words px-0.5 text-center text-xs leading-tight text-slate-600 sm:text-sm"
              >
                {band.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}