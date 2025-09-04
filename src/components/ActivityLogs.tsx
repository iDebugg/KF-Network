"use client";
import React, { useMemo, useState } from "react";

type ActionType = "LOGIN" | "MINING_START" | "PROFILE_UPDATE" | "TRANSACTION" | "ADMIN_ACTION";

type LogRow = {
  id: string;          
  userId: string;
  action: ActionType;
  email: string;
  ip: string;
  at: string;          
};

const seed: LogRow[] = [
  { id: "1", userId: "KF001245", action: "LOGIN",          email: "jamesokoro@email.com",  ip: "102.89.12.45",  at: "2025-08-22T09:15:00" },
  { id: "2", userId: "KF001312", action: "MINING_START",   email: "lawalmina@email.com",   ip: "102.77.23.11",  at: "2025-08-22T10:05:00" },
  { id: "3", userId: "KF001245", action: "PROFILE_UPDATE", email: "vicadewale@email.com",  ip: "102.89.12.45",  at: "2025-08-22T10:15:00" },
  { id: "4", userId: "KF001569", action: "TRANSACTION",    email: "nova.dev@email.com",    ip: "102.65.44.22",  at: "2025-08-22T11:25:00" },
  { id: "5", userId: "ADMIN001", action: "ADMIN_ACTION",   email: "ife.eze@email.com",     ip: "192.168.1.11",  at: "2025-08-22T12:10:00" },
  { id: "6", userId: "KF001245", action: "PROFILE_UPDATE", email: "vicadewale@email.com",  ip: "102.89.12.45",  at: "2025-08-22T10:15:00" },
  { id: "7", userId: "KF001569", action: "TRANSACTION",    email: "nova.dev@email.com",    ip: "102.65.44.22",  at: "2025-08-22T11:25:00" },
  { id: "8", userId: "ADMIN001", action: "ADMIN_ACTION",   email: "ife.eze@email.com",     ip: "192.168.1.11",  at: "2025-08-22T12:10:00" },
  
];

export default function ActivityLogs() {
  const [rows] = useState<LogRow[]>(seed);
  const [q, setQ] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<{
    actions: Record<ActionType, boolean>;
    from?: string; 
    to?: string;   
  }>({
    actions: { LOGIN: false, MINING_START: false, PROFILE_UPDATE: false, TRANSACTION: false, ADMIN_ACTION: false },
  });

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const activeActions = (Object.keys(filters.actions) as ActionType[]).filter(a => filters.actions[a]);

    return rows.filter((r) => {
      const matchesQ =
        !query ||
        r.userId.toLowerCase().includes(query) ||
        r.action.toLowerCase().includes(query) ||
        r.email.toLowerCase().includes(query) ||
        r.ip.toLowerCase().includes(query);

      const matchesAction = activeActions.length === 0 || activeActions.includes(r.action);

      const ts = new Date(r.at).getTime();
      const fromOk = !filters.from || ts >= new Date(filters.from + "T00:00:00").getTime();
      const toOk   = !filters.to   || ts <= new Date(filters.to   + "T23:59:59").getTime();

      return matchesQ && matchesAction && fromOk && toOk;
    });
  }, [rows, q, filters]);

  const activeFilterCount =
    (Object.values(filters.actions).filter(Boolean).length || 0) +
    (filters.from ? 1 : 0) + (filters.to ? 1 : 0);

  return (
    <div className="rounded-3xl bg-white p-4 sm:p-6">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[15px] font-semibold text-gray-800">Activity Logs</h2>

        <div className="flex items-center gap-2">
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="h-11  rounded-2xl border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none ring-purple-200 focus:ring-4"
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className="inline-flex items-center gap-2 h-11 rounded-2xl border border-gray-200 bg-white px-4 text-sm"
            >
              <FunnelIcon className="h-4 w-4" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="ml-1 rounded-full bg-violet-600 px-1.5 text-[10px] font-semibold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {filterOpen && (
              <div className="absolute right-0 z-10 mt-2 w-80 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl">
                <div className="mb-2 text-xs font-semibold text-gray-500">Action Type</div>
                <div className="mb-3 flex flex-wrap gap-2">
                  {(["LOGIN","MINING_START","PROFILE_UPDATE","TRANSACTION","ADMIN_ACTION"] as ActionType[]).map((a) => (
                    <label key={a} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-2 py-1 text-[13px]">
                      <input
                        type="checkbox"
                        checked={filters.actions[a]}
                        onChange={(e) => setFilters((f) => ({
                          ...f, actions: { ...f.actions, [a]: e.target.checked }
                        }))}
                        className="size-4 accent-violet-600"
                      />
                      <span className="tracking-tight">{a}</span>
                    </label>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <DateField
                    label="From"
                    value={filters.from}
                    onChange={(v) => setFilters((f) => ({ ...f, from: v }))}
                  />
                  <DateField
                    label="To"
                    value={filters.to}
                    onChange={(v) => setFilters((f) => ({ ...f, to: v }))}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() =>
                      setFilters({
                        actions: { LOGIN: false, MINING_START: false, PROFILE_UPDATE: false, TRANSACTION: false, ADMIN_ACTION: false },
                      })
                    }
                    className="text-xs font-semibold text-gray-600 hover:underline"
                  >
                    Clear all
                  </button>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-200 bg-white">
  <div className="overflow-x-auto">
    <div className="max-h-[21rem] overflow-y-auto"> 
      <table className=" w-full text-[15px] hidden md:table ">
        <thead className="sticky top-0 z-10 bg-gray-50">
          <tr className="text-gray-500">
            <Th>User ID</Th>
            <Th>Action Type</Th>
            <Th>Email</Th>
            <Th>IP Address</Th>
            <Th>Date/Time</Th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {filtered.map((r) => (
            <tr key={r.id} className="text-gray-800 h-14 align-middle"> 
              <Td>{r.userId}</Td>
              <Td className="tracking-tight">{r.action}</Td>
              <Td className="text-gray-700">{r.email}</Td>
              <Td className="text-gray-700">{r.ip}</Td>
              <Td className="text-gray-800">{formatDateTime(r.at)}</Td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                No activity matches your search/filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <table className=" w-full text-[15px] table md:hidden">
        {/* keep header visible while body scrolls */}
        <thead className="sticky top-0 z-10 bg-gray-50">
          <tr className="text-gray-500">
            <Th>User ID</Th>
            <Th>Action Type</Th>
            {/* <Th>Email</Th>
            <Th>IP Address</Th> */}
            <Th>Date</Th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {filtered.map((r) => (
            /* fixed row height so 5 fit neatly */
            <tr key={r.id} className="text-gray-800 h-14 align-middle text-sm"> 
              <Td>{r.userId}</Td>
              <Td className="tracking-tight">{r.action}</Td>
              <Td className="text-gray-700 hidden">{r.email}</Td>
              <Td className="text-gray-700 hidden">{r.ip}</Td>
              <Td className="text-gray-800">{formatDateTime(r.at)}</Td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                No activity matches your search/filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
</div>

    </div>
  );
}

/* ------------ small bits ------------ */

function Th({ children }: React.PropsWithChildren) {
  return (
    <th className="px-4 py-3 text-left text-[15px] font-medium">{children}</th>
  );
}
function Td({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <td className={`px-4 py-4 ${className}`}>{children}</td>;
}
function DateField({
  label, value, onChange,
}: { label: string; value?: string; onChange: (v?: string) => void }) {
  return (
    <label className="grid">
      <span className="mb-1 text-xs text-gray-500">{label}</span>
      <input
        type="date"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || undefined)}
        className="h-10 rounded-xl border border-gray-200 px-2 text-sm outline-none focus:ring-4 ring-purple-200"
      />
    </label>
  );
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const date = d.toISOString().slice(0, 10); // YYYY-MM-DD
  const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return `${date} ${time}`;
}

function FunnelIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 3H2l8 9v7l4 2v-9l8-9Z" />
    </svg>
  );
}
