"use client";
import React, { useMemo, useState } from "react";
import AddBlogModal from "./AddBlogModal";

export type PostStatus = "Draft" | "Paused" | "Active";
export type PostRow = {
  id: string;
  title: string;
  subtitle: string;
  status: PostStatus;
  imageUrl?: string;
};

const truncateChars = (str = "", max = 11) => {
  const chars = Array.from(str);
  return chars.length > max ? chars.slice(0, max).join("") + "…" : str;
};

export default function BlogManagerList() {
  const [rows, setRows] = useState<PostRow[]>([
    {
      id: "1",
      title: "5 Ways to maximize your savings with rewards",
      subtitle: "Boost your balance with simple habits",
      status: "Draft",
      imageUrl: "/OnlineCouse.svg",
    },
    {
      id: "2",
      title: "Why Daily Mini-Deposits Beat Monthly Savings",
      subtitle: "Boost your balance with compounding consistency",
      status: "Paused",
    },
    {
      id: "3",
      title: "Referral Rewards: Turn friends into free cash",
      subtitle: "Boost your balance with friendly referrals",
      status: "Active",
    },
    {
      id: "4",
      title: "Understanding APR vs APY in savings products",
      subtitle: "Boost your balance with smarter choices",
      status: "Active",
    },
    {
      id: "5",
      title: "Referral Rewards: Turn friends into free cash",
      subtitle: "Boost your balance with friendly referrals",
      status: "Active",
    },
    {
      id: "6",
      title: "Understanding APR vs APY in savings products",
      subtitle: "Boost your balance with smarter choices",
      status: "Active",
    },
  ]);

  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | PostStatus>("All");
  const [showAddBlog, setShowAddBlog] = useState(false);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQ =
        !query ||
        r.title.toLowerCase().includes(query) ||
        r.subtitle.toLowerCase().includes(query);
      const matchesS = statusFilter === "All" || r.status === statusFilter;
      return matchesQ && matchesS;
    });
  }, [rows, q, statusFilter]);

  function onEdit(row: PostRow) {
    alert(`Edit: ${row.title}`);
  }

  function onToggle(row: PostRow) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === row.id
          ? { ...r, status: r.status === "Active" ? "Paused" : "Active" }
          : r
      )
    );
  }

  function onDelete(row: PostRow) {
    const ok = confirm(`Delete “${row.title}”?`);
    if (!ok) return;
    setRows((prev) => prev.filter((r) => r.id !== row.id));
  }

  function handleCreate(newPost: PostRow) {
    setRows((prev) => [newPost, ...prev]);
    setShowAddBlog(false);
  }

  return (
    <div className="w-full rounded-[28px] bg-white ">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">Blog Manager</h2>

      <div className="flex items-center gap-3 justify-between lg:justify-start">

        <div className="relative ml-0 w-full max-w-md l">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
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
            className="h-12 w-full rounded-2xl bg-gray-50 pl-11 pr-4 text-[15px] text-gray-700 placeholder:text-gray-400 outline-none ring-1 ring-transparent focus:ring-purple-400/40"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="h-12 rounded-2xl bg-white px-4 pr-9 text-sm text-gray-700 shadow-sm ring-1 ring-gray-200 focus:ring-purple-400/40 appearance-none"
            >
              <option>All</option>
              <option>Draft</option>
              <option>Paused</option>
              <option>Active</option>
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          <button
            onClick={() => setShowAddBlog(true)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 text-white shadow-md transition active:scale-95"
            title="New"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>

      </div>

      <ul className="mt-4 divide-y divide-gray-100 overflow-y-auto h-[20rem] pr-1">
        {filtered.map((row) => (
          <li
            key={row.id}
            className="flex h-20 items-center justify-between py-2"
          >
            <div className="flex items-center gap-2">
              <Thumb url={row.imageUrl} />
              <div className="grid">
                <h1 className="text-sm font-semibold text-gray-800" title={row.title}>
                  {truncateChars(row.title, 11)}
                </h1>
                <h1 className="text-sm text-gray-500" title={row.subtitle}>
                  {truncateChars(row.subtitle, 11)}
                </h1>
              </div>
            </div>

            <StatusPill status={row.status} />

            <div className="flex items-center gap-2">
              <button title="Edit" onClick={() => onEdit(row)}>
                <img src="/editSquare.svg" alt="" className="w-6 h-6" />
              </button>

              <button
                title={row.status === "Active" ? "Pause" : "Play"}
                onClick={() => onToggle(row)}
              >
                {row.status === "Active" ? (
                  <img src="/play.svg" alt="" className="w-7 h-7" />
                ) : (
                  <img src="/pause.svg" alt="" className="w-7 h-7" />
                )}
              </button>

              <button onClick={() => onDelete(row)} title="Delete">
                <img src="/deleteForever.svg" alt="" className="w-7 h-7" />
              </button>
            </div>
          </li>
        ))}
      </ul>


      {showAddBlog && (
        <AddBlogModal
          onClose={() => setShowAddBlog(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}

function StatusPill({ status }: { status: PostStatus }) {
  const base = "rounded-xl px-3 py-1 text-sm font-medium ring-1";
  if (status === "Draft")
    return (
      <span className={`${base} bg-gray-100 text-gray-700 ring-gray-200`}>
        Draft
      </span>
    );
  if (status === "Paused")
    return (
      <span className={`${base} bg-yellow-100 text-yellow-800 ring-yellow-200`}>
        Paused
      </span>
    );
  return (
    <span className={`${base} bg-green-100 text-green-700 ring-green-200`}>
      Active
    </span>
  );
}

function Thumb({ url }: { url?: string }) {
  if (!url) {
    return (
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600" />
    );
  }
  return (
    <img src={url} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
  );
}
