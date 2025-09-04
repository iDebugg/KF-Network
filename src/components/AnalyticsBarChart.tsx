import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  // ReferenceDot,
  Tooltip,
} from "recharts";

// Types
export type AnalyticsPoint = {
  day: string; // e.g. "Mon"
  value: number; // e.g. 7200 (represents 7.2k)
};

export type AnalyticsBarsProps = {
  title?: string;
  data?: AnalyticsPoint[];
  // Optional single highlight point (pink circle in the mock)
  highlight?: { day: string; value: number } | null;
  // Max value for the Y axis. Defaults to 10000 (10k)
  max?: number;
};

// Default sample data — replace or pass via props when your API is ready
const DEFAULT_DATA: AnalyticsPoint[] = [
  { day: "Mon", value: 7000 },
  { day: "Tue", value: 8100 },
  { day: "Wed", value: 9300 },
  { day: "Thu", value: 7400 },
  { day: "Fri", value: 8900 },
  { day: "Sat", value: 6500 },
  { day: "Sun", value: 9500 },
];

export default function AnalyticsBars({
  title = "Analytics",
  data = DEFAULT_DATA,
  highlight = { day: "Wed", value: 7200 },
  max = 10000,
}: AnalyticsBarsProps) {
  // Ensure the chart domain accommodates both data and highlight
  const ymax = Math.max(max, ...data.map((d) => d.value), highlight?.value ?? 0);

  return (
    <div className="w-full rounded-3xl bg-gray-100 p-2 sm:p-3">
      <div className="mb-3 text-lg font-semibold text-gray-700">{title}</div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            {/* defs for gradient + diagonal hatch */}
            <defs>
              <linearGradient id="barFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>

              <pattern
                id="diagonalHatch"
                patternUnits="userSpaceOnUse"
                width="16"
                height="16"
                patternTransform="skewX(-20)"
              >
                <rect x="0" y="0" width="16" height="16" fill="transparent" />
                {/* diagonal stripe */}
                <path d="M0 16 L16 0" stroke="white" strokeOpacity={0.2} strokeWidth={6} />
              </pattern>
            </defs>

            <CartesianGrid vertical={false} strokeDasharray="2 6" stroke="#D1D5DB" />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 14 }}
            />

            <YAxis
              domain={[0, ymax]}
              ticks={[0, 2000, 4000, 6000, 8000, 10000].filter((t) => t <= ymax)}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
              tick={{ fill: "#6B7280", fontSize: 14 }}
              width={32}
            />

            {/* Base gradient bars */}
            <Bar
              dataKey="value"
              radius={[12, 12, 12, 12]}
              fill="url(#barFill)"
              barSize={46}
            />

            {/* Diagonal hatch overlay */}
            <Bar
              dataKey="value"
              radius={[12, 12, 12, 12]}
              fill="url(#diagonalHatch)"
              barSize={46}
            />

          

            <Tooltip
              cursor={{ fill: "rgba(124, 58, 237, 0.08)" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
              }}
              labelStyle={{ color: "#6B7280" }}
              formatter={(value: number) => [`${(value as number).toLocaleString()}`, "Value"]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      
    </div>
  );
}

/*
USAGE
-----

import AnalyticsBars from "./AnalyticsBars";

export default function Example() {
  return (
    <div className="max-w-4xl p-6">
      <AnalyticsBars />
    </div>
  );
}

// When your API endpoint is ready, just map your payload to
// [{ day: "Mon", value: 7000 }, ...] and pass as the `data` prop.
// No fetch/SWR stubs included, as requested.
*/
