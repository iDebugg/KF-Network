"use client";
import React, { useMemo } from "react";

type Slice = {
  label: string;
  value: number;
  color: string;          // base color
  pattern?: "diagonal" | "dots" | "none";
};

const DEFAULT_DATA: Slice[] = [
  { label: "Reported Accounts",  value: 46, color: "#7C4DFF", pattern: "diagonal" },
  { label: "Transaction Issues", value: 29, color: "#A78BFA", pattern: "dots" },
  { label: "KYC Issues",         value: 37, color: "#0A0A0B", pattern: "diagonal" },
  { label: "Marketplace Issues", value: 12, color: "#4B5563", pattern: "dots" },
];

export default function ReportOverviewCard({
  data = DEFAULT_DATA,
  title = "Report Overview",
}: {
  data?: Slice[];
  title?: string;
}) {
  const total = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);

  const R = 84;                                 // radius
  const STROKE = 26;                            // thickness
  const C = 2 * Math.PI * R;                    // circumference
  const GAP = 8;                                // visual gap between slices (px along arc)

  const slices = useMemo(() => {
    let accLen = 0;
    return data.map((d, i) => {
      const segLen = (d.value / total) * C;
      const visibleLen = Math.max(segLen - GAP, 0);
      const dasharray = `${visibleLen} ${C - visibleLen}`;
      const offset = -(accLen + GAP / 2); 
      accLen += segLen;
      return { ...d, dasharray, offset };
    });
  }, [data, total, C]);

  return (
    <div className="rounded-[28px] bg-white p-4 sm:p-6 shadow-sm">
      <h3 className="mb-3 text-[17px] font-semibold text-[#404040]">{title}</h3>

      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <div className="text-3xl font-normal leading-none text-gray-900">
            {total} <span className="text-3xl font-medium text-gray-800">Reports</span>
          </div>

          <ul className="mt-5 space-y-3">
            {data.map((d, idx) => (
              <li key={idx} className="flex items-center gap-3 text-gray-800">
                <LegendSwatch color={d.color} pattern={d.pattern} />
                <span className="text-[17px]">
                  <span className="font-semibold">{d.value}</span>{" "}
                  <span className="text-gray-600 text-sm">{d.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 flex items-center justify-center md:order-2">
          <svg
            viewBox="0 0 220 220"
            className="h-[240px] w-[240px] sm:h-[280px] sm:w-[280px]"
            aria-label="Reports distribution"
          >
            <defs>
              {/* diagonal pattern */}
              <pattern id="diag" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="10" height="10" fill="transparent" />
                <rect x="0" y="0" width="4" height="10" fill="rgba(255,255,255,0.22)" />
              </pattern>
              {/* dots pattern */}
              <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="transparent" />
                <circle cx="6" cy="6" r="1.5" fill="rgba(255,255,255,0.35)" />
              </pattern>
              {/* dark variants (make patterns a bit lighter on dark fills) */}
              <pattern id="diag-dark" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="10" height="10" fill="transparent" />
                <rect x="0" y="0" width="4" height="10" fill="rgba(255,255,255,0.18)" />
              </pattern>
              <pattern id="dots-dark" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="transparent" />
                <circle cx="6" cy="6" r="1.5" fill="rgba(255,255,255,0.28)" />
              </pattern>
            </defs>

            {/* base track */}
            <g transform="translate(110,110)">
              <circle
                r={R}
                fill="none"
                stroke="#F1F1F1"
                strokeWidth={STROKE}
              />
              {/* slices */}
              {slices.map((s, i) => {
                const isDark = brightness(s.color) < 140;
                const patternId =
                  s.pattern === "diagonal"
                    ? (isDark ? "diag-dark" : "diag")
                    : s.pattern === "dots"
                    ? (isDark ? "dots-dark" : "dots")
                    : undefined;

                return (
                  <g key={i} transform="rotate(-90)">
                    {/* color stroke */}
                    <circle
                      r={R}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={STROKE}
                      strokeLinecap="round"
                      strokeDasharray={s.dasharray}
                      strokeDashoffset={s.offset}
                    />
                    {/* pattern overlay (uses same dasharray) */}
                    {patternId && (
                      <circle
                        r={R}
                        fill="none"
                        stroke={`url(#${patternId})`}
                        strokeWidth={STROKE}
                        strokeLinecap="round"
                        strokeDasharray={s.dasharray}
                        strokeDashoffset={s.offset}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------- small helpers ---------- */

function LegendSwatch({ color, pattern = "none" }: { color: string; pattern?: Slice["pattern"] }) {
  // tiny svg square with the same pattern look
  const isDark = brightness(color) < 140;
  const pid =
    pattern === "diagonal" ? (isDark ? "diag-dark" : "diag")
    : pattern === "dots"   ? (isDark ? "dots-dark" : "dots")
    : undefined;

  return (
    <svg width="22" height="22" className="shrink-0 rounded-lg overflow-hidden">
      <rect width="22" height="22" rx="6" fill={color} />
      {pid && <rect width="22" height="22" rx="6" fill={`url(#${pid})`} />}
      <defs>
        <pattern id="diag" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="transparent" />
          <rect x="0" y="0" width="4" height="10" fill="rgba(255,255,255,0.22)" />
        </pattern>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="transparent" />
          <circle cx="6" cy="6" r="1.5" fill="rgba(255,255,255,0.35)" />
        </pattern>
        <pattern id="diag-dark" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="transparent" />
          <rect x="0" y="0" width="4" height="10" fill="rgba(255,255,255,0.18)" />
        </pattern>
        <pattern id="dots-dark" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="transparent" />
          <circle cx="6" cy="6" r="1.5" fill="rgba(255,255,255,0.28)" />
        </pattern>
      </defs>
    </svg>
  );
}

function brightness(hex: string) {
  const h = hex.replace("#", "");
  const bigint = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
  const r = (bigint >> 16) & 255, g = (bigint >> 8) & 255, b = bigint & 255;
  // perceived brightness
  return Math.round((r * 299 + g * 587 + b * 114) / 1000);
}
