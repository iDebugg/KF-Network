"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PostRow } from "./BlogManagerList";

type AddBlogModalProps = {
  onClose: () => void;
  onCreate: (row: PostRow) => void;
};

export default function AddBlogModal({ onClose, onCreate }: AddBlogModalProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [type, setType] = useState("Article");
  const [body, setBody] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | undefined>();

  const dialogRef = useRef<HTMLDivElement>(null);

  // ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!coverFile) {
      setCoverPreview(undefined);
      return;
    }
    const url = URL.createObjectURL(coverFile);
    setCoverPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [coverFile]);

  const canPublish = useMemo(
    () => title.trim().length > 0 && author.trim().length > 0 && body.trim().length > 0,
    [title, author, body]
  );

  function handlePublish() {
    if (!canPublish) return;
    const newRow: PostRow = {
      id: Date.now().toString(),
      title: title.trim(),
      subtitle: author.trim(),
      status: "Draft", // default like in the screenshot flow
      imageUrl: coverPreview, // object URL preview
    };
    onCreate(newRow);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-[inter]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        className="relative z-10 w-[min(920px,92vw)] rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2 text-gray-700">
            <span className="text-sm font-semibold">Compose Blog</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="rounded p-2 hover:bg-gray-50"
              title="Fullscreen"
              onClick={() => {
                if (!document.fullscreenElement) dialogRef.current?.requestFullscreen().catch(() => {});
                else document.exitFullscreen().catch(() => {});
              }}
            >
              {/* fullscreen icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" />
              </svg>
            </button>
            <button className="rounded p-2 hover:bg-gray-50" title="Close" onClick={onClose}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-4 sm:px-6 pt-3 pb-20">
          {/* Title */}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Type blog title"
            className="w-full h-12 rounded-xl border border-gray-200 bg-white px-4 text-[15px] outline-none focus:ring-4 ring-purple-200"
          />

          {/* Author + Cover + Type */}
          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Type blog author"
              className="h-12 flex-1 rounded-xl border border-gray-200 bg-white px-4 text-[15px] outline-none focus:ring-4 ring-purple-200"
            />

            {/* Upload cover */}
            <label className="h-12 flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-[15px] text-gray-700 cursor-pointer hover:bg-gray-50">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 16l6-6 4 4 2-2 4 4" />
                <circle cx="8.5" cy="8.5" r="1.5" />
              </svg>
              <span>{coverFile ? "Change cover image" : "Upload cover image"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
            </label>

            {/* Type select */}
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="h-12 rounded-xl border border-gray-200 bg-white px-3 text-[15px] text-gray-700 outline-none focus:ring-4 ring-purple-200"
            >
              <option>Article</option>
              <option>Tutorial</option>
              <option>News</option>
              <option>Announcement</option>
            </select>
          </div>

          {/* Toolbar (visual only to match the screenshot) */}
          <div className="mt-3 flex items-center gap-2 text-gray-600">
            {[
              "undo",
              "redo",
              "H",
              "B",
              "I",
              "U",
              "S",
              "•",
              "1.",
              "—",
              "link",
              "img",
            ].map((k) => (
              <button
                key={k}
                type="button"
                className="h-9 w-9 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold"
                title={k}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Editor */}
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Type message…."
            className="mt-3 min-h-[340px] w-full rounded-xl border border-gray-200 bg-white p-4 text-[15px] text-gray-700 outline-none focus:ring-4 ring-purple-200 resize-vertical"
          />

          {/* Cover preview (if any) */}
          {coverPreview && (
            <div className="mt-3">
              <img
                src={coverPreview}
                alt="Cover preview"
                className="max-h-40 rounded-xl object-cover border border-gray-200"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 right-4">
          <button
            onClick={handlePublish}
            disabled={!canPublish}
            className={`inline-flex items-center gap-2 rounded-xl px-4 h-11 text-white shadow-md transition ${
              canPublish
                ? "bg-violet-600 hover:bg-violet-700 active:scale-95"
                : "bg-gray-300 cursor-not-allowed"
            }`}
            title="Publish blog"
          >
            <span>Publish blog</span>
            {/* lock icon to match screenshot vibe */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="11" width="16" height="9" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
