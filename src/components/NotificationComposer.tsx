import React, { useEffect, useRef, useState } from "react";

export type NotificationType = "System" | "Update" | "Promo";

export default function NotificationComposer() {
  const [type, setType] = useState<NotificationType | null>(null);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const popRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!open) return;
      const el = popRef.current;
      if (el && !el.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  function handleSend() {
    // No networking — stub only
    const payload = { type, title, message };
    console.log("Send Notification:", payload);
    alert(
      `Pretend sending...\n\nType: ${type ?? "(none)"}\nTitle: ${title}\nMessage: ${message.slice(0, 80)}${
        message.length > 80 ? "…" : ""
      }`
    );
  }

  return (
    <div className="w-full rounded-3xl grid">
        <div className="grid md:flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-gray-700">Send Notification</h2>


      <div className="flex items-center gap-3">
        <div className="relative" ref={popRef}>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-12 items-center gap-3 rounded-2xl border border-transparent bg-white px-4 pr-12 text-sm font-medium text-gray-600 shadow-sm outline-none ring-2 ring-transparent transition-all focus:ring-purple-400/40 hover:shadow-md"
          >
            <span className="rounded-xl bg-white/0 px-1 text-gray-400">
              {type ? type : "Select type…"}
            </span>
            <svg
              className="pointer-events-none absolute right-4 h-5 w-5 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl ring-2 ring-purple-500/70"
              style={{ display: open ? "block" : "none" }}
            />
          </button>

  
          {open && (
            <div
              role="listbox"
              tabIndex={-1}
              className="absolute z-10 mt-2 w-72 origin-top-left rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5"
            >
              <div className="px-2 pb-2 pt-1 text-sm font-medium text-gray-500">
                Select notification type
              </div>
              <div className="my-1 h-px bg-gray-100" />

              <ul className="space-y-1 p-1">
                {(["System", "Update", "Promo"] as NotificationType[]).map(
                  (opt) => (
                    <li key={opt}>
                      <button
                        role="option"
                        aria-selected={type === opt}
                        onClick={() => {
                          setType(opt);
                          setOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-gray-700 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                      >
                        <span className="text-[15px]">{opt}</span>
                        <Radio isActive={type === opt} />
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSend}
          className="ml-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 text-white shadow-md transition active:scale-95"
          title="Send"
        >
         <img src="\sendIcon.svg" alt="" />
        </button>
        </div>
      </div>

 
      <div className="mt-4 space-y-3">
        <input
          type="text"
          placeholder="Type Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-2xl border border-transparent bg-white px-4 py-3 text-[15px] text-gray-700 placeholder:text-gray-400 shadow-sm outline-none ring-2 ring-transparent transition focus:ring-purple-400/40"
        />
        <textarea
          placeholder="Type message…"
          rows={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-2xl border border-transparent bg-white px-4 py-3  text-gray-700 placeholder:text-gray-400 shadow-sm outline-none ring-2 ring-transparent transition focus:ring-purple-400/40"
        />
      </div>


      <div className="" />
    </div>
  );
}

function Radio({ isActive }: { isActive: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid h-5 w-5 place-items-center rounded-full border ${
        isActive
          ? "border-purple-500 bg-white"
          : "border-gray-300 bg-white"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isActive ? "bg-purple-500" : "bg-transparent"
        }`}
      />
    </span>
  );
}

/*
USAGE
-----

import NotificationComposer from "./NotificationComposer";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <NotificationComposer />
    </div>
  );
}

// Hook up your API later by replacing the handleSend() stub.
*/
