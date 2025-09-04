"use client";
import React, { useMemo, useState } from "react";

type Status = "Online" | "Offline" | "Blocked";

type UserRow = {
  id: string;
  fullName: string;
  email: string;
  username: string;
  status: Status;
  xp: number;
  kfCoin: number;
};

const seed: UserRow[] = [
  { id: "1", fullName: "James Okoro", email: "jamesokoro@email.com", username: "j_okoro", status: "Online", xp: 2450, kfCoin: 12.5 },
  { id: "2", fullName: "Mina Lawal", email: "lawalmina@email.com", username: "minaQueen", status: "Online", xp: 980, kfCoin: 4.2 },
  { id: "3", fullName: "Victor Adewale", email: "vicadewale@email.com", username: "blockboss", status: "Blocked", xp: 5120, kfCoin: 22.8 },
  { id: "4", fullName: "Nova Daniels", email: "nova.dev@email.com", username: "dev_nova", status: "Offline", xp: 310, kfCoin: 1.0 },
  { id: "5", fullName: "Sarah Bello", email: "sarahb@email.com", username: "sbello", status: "Online", xp: 1560, kfCoin: 7.3 },
  { id: "6", fullName: "Michael Chike", email: "mchike@email.com", username: "crypto_mike", status: "Blocked", xp: 3220, kfCoin: 15.1 },
  { id: "7", fullName: "Nova Daniels", email: "nova.dev@email.com", username: "dev_nova", status: "Offline", xp: 310, kfCoin: 1.0 },
  { id: "8", fullName: "Sarah Bello", email: "sarahb@email.com", username: "sbello", status: "Online", xp: 1560, kfCoin: 7.3 },
  { id: "9", fullName: "Michael Chike", email: "mchike@email.com", username: "crypto_mike", status: "Blocked", xp: 3220, kfCoin: 15.1 },
];

export default function UserManagementTable() {
  const [rows, setRows] = useState<UserRow[]>(seed);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<{
    statuses: Record<Status, boolean>;
    xpMin?: number;
    xpMax?: number;
    coinMin?: number;
    coinMax?: number;
  }>({
    statuses: { Online: false, Offline: false, Blocked: false },
  });

  // Search & filter
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQ =
        !query ||
        r.fullName.toLowerCase().includes(query) ||
        r.email.toLowerCase().includes(query) ||
        r.username.toLowerCase().includes(query);

      // statuses
      const activeStatuses = (Object.keys(filters.statuses) as Status[]).filter(
        (k) => filters.statuses[k]
      );
      const matchesStatus =
        activeStatuses.length === 0 || activeStatuses.includes(r.status);

      // ranges
      const matchesXp =
        (filters.xpMin === undefined || r.xp >= filters.xpMin) &&
        (filters.xpMax === undefined || r.xp <= filters.xpMax);

      const matchesCoin =
        (filters.coinMin === undefined || r.kfCoin >= filters.coinMin) &&
        (filters.coinMax === undefined || r.kfCoin <= filters.coinMax);

      return matchesQ && matchesStatus && matchesXp && matchesCoin;
    });
  }, [rows, q, filters]);

  const allVisibleSelected =
    filtered.length > 0 &&
    filtered.every((r) => selected.has(r.id)) &&
    selected.size >= filtered.length;

  function toggleSelectAll() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        filtered.forEach((r) => next.delete(r.id));
      } else {
        filtered.forEach((r) => next.add(r.id));
      }
      return next;
    });
  }
  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function pill(status: Status) {
    const styles: Record<Status, string> = {
      Online: "bg-green-100 text-green-700 ring-green-200",
      Offline: "bg-gray-100 text-gray-600 ring-gray-200",
      Blocked: "bg-rose-100 text-rose-700 ring-rose-200",
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs ring-1 ${styles[status]}`}>
        {status}
      </span>
    );
  }

  function exportJSON(data: UserRow[]) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    download(url, "users.json");
  }

  function exportCSV(data: UserRow[]) {
    const headers = ["Full Name", "Email", "Username", "Status", "XP", "KF-Coin"];
    const lines = data.map((r) =>
      [
        r.fullName,
        r.email,
        r.username,
        r.status,
        r.xp.toString(),
        r.kfCoin.toString(),
      ]
        .map(csvEscape)
        .join(",")
    );
    const csv = [headers.join(","), ...lines].join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );
    download(url, "users.csv");
  }

  function download(url: string, filename: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  const dataToExport =
    selected.size > 0 ? rows.filter((r) => selected.has(r.id)) : filtered;

  function onDelete(id: string) {
    setRows((prev) => prev.filter((r) => r.id !== id));
    setSelected((prev) => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  }

  function toggleBlock(id: string) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
            ...r,
            status:
              r.status === "Blocked"
                ? "Online"
                : r.status === "Online"
                  ? "Blocked"
                  : "Blocked",
          }
          : r
      )
    );
  }

  const activeFilterCount =
    (Object.values(filters.statuses).filter(Boolean).length || 0) +
    (filters.xpMin !== undefined ? 1 : 0) +
    (filters.xpMax !== undefined ? 1 : 0) +
    (filters.coinMin !== undefined ? 1 : 0) +
    (filters.coinMax !== undefined ? 1 : 0);

  return (
    <div className="rounded-2xl p-4 sm:p-5 bg-white">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ">
        <h2 className="text-sm font-semibold ">User Management Table</h2>

        <div className="md:flex items-center gap-2 hidden">
          {/* Search */}
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="h-10 w-[220px] rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none ring-purple-200 focus:ring-4"
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 h-10 text-sm"
              title="Filter"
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
              <div className="absolute right-0 z-10 mt-2 w-80 rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
                <div className="mb-2 text-xs font-semibold text-gray-500">Status</div>
                <div className="mb-3 flex flex-wrap gap-2">
                  {(["Online", "Offline", "Blocked"] as Status[]).map((s) => (
                    <label
                      key={s}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-2 py-1 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={filters.statuses[s]}
                        onChange={(e) =>
                          setFilters((f) => ({
                            ...f,
                            statuses: { ...f.statuses, [s]: e.target.checked },
                          }))
                        }
                        className="size-4 accent-violet-600"
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>

                <div className="grid  gap-2 text-sm">
                  <NumberField
                    label="XP Min"
                    value={filters.xpMin}
                    onChange={(v) => setFilters((f) => ({ ...f, xpMin: v }))}
                  />
                  <NumberField
                    label="XP Max"
                    value={filters.xpMax}
                    onChange={(v) => setFilters((f) => ({ ...f, xpMax: v }))}
                  />
                  <NumberField
                    label="KF-Coin Min"
                    value={filters.coinMin}
                    onChange={(v) => setFilters((f) => ({ ...f, coinMin: v }))}
                  />
                  <NumberField
                    label="KF-Coin Max"
                    value={filters.coinMax}
                    onChange={(v) => setFilters((f) => ({ ...f, coinMax: v }))}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() =>
                      setFilters({ statuses: { Online: false, Offline: false, Blocked: false } })
                    }
                    className="text-xs font-semibold text-gray-600 hover:underline"
                  >
                    Clear all
                  </button>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Export */}
          <div className="relative">
            <details className="group">
              <summary className="list-none">
                <button
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 h-10 text-sm"
                  title="Export"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </summary>
              <div className="absolute right-0 z-10 mt-2 w-40 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                <button
                  onClick={() => exportCSV(dataToExport)}
                  className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-gray-50"
                >
                  CSV
                </button>
                <button
                  onClick={() => exportJSON(dataToExport)}
                  className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-gray-50"
                >
                  JSON
                </button>
              </div>
            </details>
          </div>
        </div>
        <div className="grid items-center gap-2 md:hidden">

          <div className="relative ">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none ring-purple-200 focus:ring-4"
            />
          </div>

          <div className="flex ">
            <div className="relative">
              <button
                onClick={() => setFilterOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 h-10 text-sm"
                title="Filter"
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
                <div className="absolute right-0 z-10 mt-2 w-80 rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
                  <div className="mb-2 text-xs font-semibold text-gray-500">Status</div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {(["Online", "Offline", "Blocked"] as Status[]).map((s) => (
                      <label
                        key={s}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-2 py-1 text-sm"
                      >
                        <input
                          type="checkbox"
                          checked={filters.statuses[s]}
                          onChange={(e) =>
                            setFilters((f) => ({
                              ...f,
                              statuses: { ...f.statuses, [s]: e.target.checked },
                            }))
                          }
                          className="size-4 accent-violet-600"
                        />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>

                  <div className="grid  gap-2 text-sm">
                    <NumberField
                      label="XP Min"
                      value={filters.xpMin}
                      onChange={(v) => setFilters((f) => ({ ...f, xpMin: v }))}
                    />
                    <NumberField
                      label="XP Max"
                      value={filters.xpMax}
                      onChange={(v) => setFilters((f) => ({ ...f, xpMax: v }))}
                    />
                    <NumberField
                      label="KF-Coin Min"
                      value={filters.coinMin}
                      onChange={(v) => setFilters((f) => ({ ...f, coinMin: v }))}
                    />
                    <NumberField
                      label="KF-Coin Max"
                      value={filters.coinMax}
                      onChange={(v) => setFilters((f) => ({ ...f, coinMax: v }))}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <button
                      onClick={() =>
                        setFilters({ statuses: { Online: false, Offline: false, Blocked: false } })
                      }
                      className="text-xs font-semibold text-gray-600 hover:underline"
                    >
                      Clear all
                    </button>
                    <button
                      onClick={() => setFilterOpen(false)}
                      className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>


            <div className="relative">
              <details className="group">
                <summary className="list-none">
                  <button
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 h-10 text-sm"
                    title="Export"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    <span>Export</span>
                  </button>
                </summary>
                <div className="absolute right-0 z-10 mt-2 w-40 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                  <button
                    onClick={() => exportCSV(dataToExport)}
                    className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-gray-50"
                  >
                    CSV
                  </button>
                  <button
                    onClick={() => exportJSON(dataToExport)}
                    className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-gray-50"
                  >
                    JSON
                  </button>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>


      <div className="overflow-x-auto ">
     
        <div className="max-h-[20rem] overflow-y-auto">
          <table className="w-full text-sm hidden md:table ">
            {/* keep the header visible while the body scrolls */}
            <thead className="sticky top-0 z-10 bg-gray-50">
              <tr className="text-gray-600">
                <th className="w-10 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll}
                    className="size-4 accent-violet-600"
                  />
                </th>
                <Th>Full Name</Th>
                <Th>Email</Th>
                <Th>Username</Th>
                <Th>Status</Th>
                <Th className="text-right">XP</Th>
                <Th className="text-right">KF-Coin</Th>
                <Th>Actions</Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filtered.map((r) => (
                /* force consistent row height so 5 rows fit neatly */
                <tr key={r.id} className="align-middle h-14">
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selected.has(r.id)}
                      onChange={() => toggleRow(r.id)}
                      className="size-4 accent-violet-600"
                    />
                  </td>
                  <td className="px-3 py-2 text-gray-800">{r.fullName}</td>
                  <td className="px-3 py-2 text-gray-600">{r.email}</td>
                  <td className="px-3 py-2 text-gray-600">{r.username}</td>
                  <td className="px-3 py-2">{pill(r.status)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.xp.toLocaleString()}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.kfCoin.toLocaleString()}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <IconButton title="Edit" onClick={() => alert(`Edit ${r.fullName}`)}>
                        <PencilIcon className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        title={r.status === "Blocked" ? "Unblock" : "Block"}
                        onClick={() => toggleBlock(r.id)}
                      >
                        <ShieldBanIcon className="h-4 w-4" />
                      </IconButton>
                      <IconButton title="Delete" onClick={() => onDelete(r.id)}>
                        <TrashIcon className="h-4 w-4 text-rose-500" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-3 py-10 text-center text-gray-500">
                    No users match your search/filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <table className="text-sm table md:hidden">
            <thead className="sticky top-0 z-10 bg-gray-50">
              <tr className="text-gray-600">
                <th className=" px-3 py-2">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll}
                    className="size-4 accent-violet-600"
                  />
                </th>
                <Th>Full Name</Th>
                <Th className="hidden">Email</Th>
                <Th>Username</Th>
                <Th>Status</Th>
                <Th className="text-right hidden">XP</Th>
                <Th className="text-right hidden">KF-Coin</Th>
                <Th className="hidden">Actions</Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filtered.map((r) => (
                <tr key={r.id} className="align-middle h-14">
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selected.has(r.id)}
                      onChange={() => toggleRow(r.id)}
                      className="size-4 accent-violet-600"
                    />
                  </td>
                  <td className="px-3 py-2 text-gray-800">{r.fullName}</td>
                  <td className="px-3 py-2 text-gray-600 hidden">{r.email}</td>
                  <td className="px-3 py-2 text-gray-600">{r.username}</td>
                  <td className="px-3 py-2">{pill(r.status)}</td>
                  <td className="px-3 py-2 text-right tabular-nums hidden">{r.xp.toLocaleString()}</td>
                  <td className="px-3 py-2 text-right tabular-nums hidden">{r.kfCoin.toLocaleString()}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2 hidden ">
                      <IconButton title="Edit" onClick={() => alert(`Edit ${r.fullName}`)}>
                        <PencilIcon className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        title={r.status === "Blocked" ? "Unblock" : "Block"}
                        onClick={() => toggleBlock(r.id)}
                      >
                        <ShieldBanIcon className="h-4 w-4" />
                      </IconButton>
                      <IconButton title="Delete" onClick={() => onDelete(r.id)}>
                        <TrashIcon className="h-4 w-4 text-rose-500" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-3 py-10 text-center text-gray-500">
                    No users match your search/filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>


      <div className="mt-3 text-xs text-gray-500">
        {selected.size > 0
          ? `${selected.size} selected — Export uses selected rows`
          : `Export uses current (filtered) rows`}
      </div>
    </div>
  );
}

/* ---------- helpers & small components ---------- */

function csvEscape(v: string) {
  const s = String(v);
  return s.includes(",") || s.includes('"') || s.includes("\n")
    ? `"${s.replace(/"/g, '""')}"`
    : s;
}

function Th({
  children,
  className = "",
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <th className={`px-3 py-2 text-left text-xs font-semibold ${className}`}>
      {children}
    </th>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: number;
  onChange: (v: number | undefined) => void;
}) {
  return (
    <label className="grid">
      <span className="mb-1 text-xs text-gray-500">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        value={value ?? ""}
        onChange={(e) => {
          const t = e.target.value;
          onChange(t === "" ? undefined : Number(t));
        }}
        className="h-9 rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-4 ring-purple-200"
      />
    </label>
  );
}

function IconButton({
  title,
  onClick,
  children,
}: React.PropsWithChildren<{ title: string; onClick?: () => void }>) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 hover:bg-gray-50"
    >
      {children}
    </button>
  );
}

/* ---------- tiny svg icons (no deps) ---------- */

function PencilIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}
function ShieldBanIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V6l-8-4-8 4v6c0 6 8 10 8 10Z" />
      <path d="m4 4 16 16" />
    </svg>
  );
}
function TrashIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}
function FunnelIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 3H2l8 9v7l4 2v-9l8-9Z" />
    </svg>
  );
}
function DownloadIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  );
}
