"use client";
import React, { useMemo, useState, useEffect } from "react";

/* ---------- Types ---------- */
type Category = "Account" | "Transaction" | "KYC" | "Marketplace";
type ReportStatus = "Pending" | "Under Review" | "Resolved" | "Not Resolved" | "Suspended";

type ReportRow = {
    id: string;            // unique row id
    reportId: string;      // e.g., RPT-1045
    category: Category;
    status: ReportStatus;
    createdAt: string;     // ISO: "2025-08-22T09:15:00"
    email: string;         // reporter email
    summary?: string;
};

/* ---------- Seed data (sample) ---------- */
const seed: ReportRow[] = [
    { id: "1", reportId: "RPT-1045", category: "Account", status: "Pending", email: "jamesokoro@email.com", createdAt: "2025-08-22T09:15:00", summary: "Login failure after password reset." },
    { id: "2", reportId: "RPT-1067", category: "Transaction", status: "Under Review", email: "lawalmina@email.com", createdAt: "2025-08-22T09:55:00", summary: "Double debit encountered on POS." },
    { id: "3", reportId: "RPT-1089", category: "KYC", status: "Pending", email: "vicadewale@email.com", createdAt: "2025-08-22T10:10:00", summary: "NIN mismatch with BVN details." },
    { id: "4", reportId: "RPT-1112", category: "Marketplace", status: "Resolved", email: "nova.dev@email.com", createdAt: "2025-08-22T10:45:00", summary: "Vendor product not visible after upload." },
    { id: "5", reportId: "RPT-1785", category: "Account", status: "Suspended", email: "ife.eze@email.com", createdAt: "2025-08-22T11:20:00", summary: "Account flagged for suspicious activity." },
    { id: "6", reportId: "RPT-0186", category: "Account", status: "Pending", email: "adaobi@email.com", createdAt: "2025-08-22T11:35:00", summary: "Cannot change profile photo." },
    { id: "7", reportId: "RPT-1643", category: "Transaction", status: "Pending", email: "seun@email.com", createdAt: "2025-08-22T12:00:00", summary: "Transfer showing processing for hours." },
    { id: "8", reportId: "RPT-1065", category: "Account", status: "Pending", email: "ope@email.com", createdAt: "2025-08-22T12:15:00", summary: "2FA not received." },
];

/* ---------- Component ---------- */
export default function ReportsTable() {
    const [rows] = useState<ReportRow[]>(seed);
    const [q, setQ] = useState("");
    const [filterOpen, setFilterOpen] = useState(false);

    // filters: a single checklist (like your second image) containing categories + statuses
    const [filters, setFilters] = useState<{
        categories: Record<Category, boolean>;
        statuses: Record<ReportStatus, boolean>;
    }>({
        categories: { Account: false, Transaction: false, KYC: false, Marketplace: false },
        statuses: { "Pending": false, "Under Review": false, "Not Resolved": false, "Resolved": false, "Suspended": false },
    });

    // search + filter
    const filtered = useMemo(() => {
        const query = q.trim().toLowerCase();

        const activeCats = (Object.keys(filters.categories) as Category[]).filter(c => filters.categories[c]);
        const activeStats = (Object.keys(filters.statuses) as ReportStatus[]).filter(s => filters.statuses[s]);

        return rows.filter(r => {
            const matchesQ =
                !query ||
                r.reportId.toLowerCase().includes(query) ||
                r.category.toLowerCase().includes(query) ||
                r.status.toLowerCase().includes(query) ||
                r.email.toLowerCase().includes(query);

            const matchesCat = activeCats.length === 0 || activeCats.includes(r.category);
            const matchesStatus = activeStats.length === 0 || activeStats.includes(r.status);

            return matchesQ && matchesCat && matchesStatus;
        });
    }, [rows, q, filters]);

    const activeFilterCount =
        (Object.values(filters.categories).filter(Boolean).length) +
        (Object.values(filters.statuses).filter(Boolean).length);

    // View modal
    const [openRow, setOpenRow] = useState<ReportRow | null>(null);
    useEffect(() => {
        const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpenRow(null);
        window.addEventListener("keydown", onEsc);
        return () => window.removeEventListener("keydown", onEsc);
    }, []);

    return (
        <div className="rounded-3xl bg-white p-4 sm:p-6">
            {/* Header row with search & filter */}
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-[15px] font-semibold text-gray-800">Reports Table</h2>

                <div className="flex items-center gap-2">
                    {/* Search */}
                    <div className="relative">
                        <svg className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                        </svg>
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search"
                            className="h-11 rounded-2xl border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none ring-purple-200 focus:ring-4"
                        />
                    </div>

                    {/* Filter button + popover */}
                    <div className="relative">
                        <button
                            onClick={() => setFilterOpen(v => !v)}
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
                            <div className="absolute right-0 z-10 mt-2 w-64 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl">
                                <div className="mb-2 text-sm font-semibold text-gray-700">Filter by</div>
                                <hr className="mb-2 border-gray-200" />

                                <div className="grid gap-2 text-[15px] text-gray-700">
                                    {(Object.keys(filters.categories) as Category[]).map((c) => (
                                        <label key={c} className="flex items-center justify-between">
                                            <span>{c}</span>
                                            <input
                                                type="checkbox"
                                                checked={filters.categories[c]}
                                                onChange={(e) =>
                                                    setFilters((f) => ({ ...f, categories: { ...f.categories, [c]: e.target.checked } }))
                                                }
                                                className="size-4 accent-violet-600"
                                            />
                                        </label>
                                    ))}
                                    {(Object.keys(filters.statuses) as ReportStatus[]).map((s) => (
                                        <label key={s} className="flex items-center justify-between">
                                            <span>{s}</span>
                                            <input
                                                type="checkbox"
                                                checked={filters.statuses[s]}
                                                onChange={(e) =>
                                                    setFilters((f) => ({ ...f, statuses: { ...f.statuses, [s]: e.target.checked } }))
                                                }
                                                className="size-4 accent-violet-600"
                                            />
                                        </label>
                                    ))}
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                    <button
                                        onClick={() =>
                                            setFilters({
                                                categories: { Account: false, Transaction: false, KYC: false, Marketplace: false },
                                                statuses: { "Pending": false, "Under Review": false, "Not Resolved": false, "Resolved": false, "Suspended": false },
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

            <div className="rounded-3xl border border-gray-200 bg-white ">
                <div className="overflow-x-auto">
                    <div className="max-h-[24rem] overflow-y-auto ">
                        <table className="w-full ">
                            <thead className="sticky top-0 z-10 bg-gray-50">
                                <tr className="text-gray-500 text-xs ">
                                    <Th>Report ID</Th>
                                    <Th>Status</Th>
                                    <Th >Category</Th>
                                    <Th>Actions</Th>
                                </tr>
                            </thead>

                            <tbody className=" text-xs">
                                {filtered.map((r) => (
                                    <tr key={r.id} className="text-gray-800 h-12 align-middle">
                                        <Td className="font-medium">{r.reportId}</Td>
                                        <Td className="hidden md:block">{r.category}</Td>
                                        <Td >{statusPill(r.status)}</Td>
                                        <Td>
                                            <button
                                                className="text-blue-600 underline "
                                                onClick={() => setOpenRow(r)}
                                            >
                                                View
                                            </button>
                                        </Td>
                                    </tr>
                                ))}

                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-10 text-center text-gray-500">
                                            No reports match your search/filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            {openRow && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/30" onClick={() => setOpenRow(null)} />
                    <div className="relative z-10 w-[min(560px,92vw)] rounded-2xl bg-white p-5 shadow-2xl">
                        <div className="mb-3 flex items-start justify-between">
                            <h3 className="text-lg font-semibold text-gray-800">Report Details</h3>
                            <button className="rounded-lg p-2 hover:bg-gray-50" onClick={() => setOpenRow(null)}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <dl className="grid grid-cols-3 gap-x-3 gap-y-2 text-[15px]">
                            <Dt>Report ID</Dt><Dd className="col-span-2">{openRow.reportId}</Dd>
                            <Dt>Category</Dt><Dd className="col-span-2">{openRow.category}</Dd>
                            <Dt>Status</Dt><Dd className="col-span-2">{statusPill(openRow.status)}</Dd>
                            <Dt>Email</Dt><Dd className="col-span-2 text-gray-700">{openRow.email}</Dd>
                            <Dt>Date/Time</Dt><Dd className="col-span-2">{formatDateTime(openRow.createdAt)}</Dd>
                        </dl>

                        {openRow.summary && (
                            <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3 text-[15px] text-gray-700">
                                {openRow.summary}
                            </div>
                        )}

                        <div className="mt-4 flex justify-end gap-2">
                            <button className="rounded-xl border border-gray-200 px-4 h-10" onClick={() => setOpenRow(null)}>
                                Close
                            </button>
                            <button className="rounded-xl bg-violet-600 px-4 h-10 text-white">
                                Take Action
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ---------- Small helpers ---------- */

function Th({ children }: React.PropsWithChildren) {
    return <th className="px-4 py-3 text-left font-medium">{children}</th>;
}
function Td({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
    return <td className={`px-4 py-4 ${className}`}>{children}</td>;
}
function Dt({ children }: React.PropsWithChildren) {
    return <dt className="text-sm text-gray-500">{children}</dt>;
}
function Dd({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
    return <dd className={`text-[15px] text-gray-800 ${className}`}>{children}</dd>;
}

function formatDateTime(iso: string) {
    const d = new Date(iso);
    const date = d.toISOString().slice(0, 10);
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

function statusPill(s: ReportStatus) {
    const map: Record<ReportStatus, string> = {
        "Pending": "bg-yellow-100 text-yellow-800 ring-yellow-200",
        "Under Review": "bg-orange-100 text-orange-700 ring-orange-200",
        "Resolved": "bg-green-100 text-green-700 ring-green-200",
        "Not Resolved": "bg-rose-100 text-rose-700 ring-rose-200",
        "Suspended": "bg-gray-200 text-gray-700 ring-gray-300",
    };
    return (
        <span className={`inline-block rounded-full px-2.5 py-1 text-xs ring-1 ${map[s]}`}>
            {s}
        </span>
    );
}
