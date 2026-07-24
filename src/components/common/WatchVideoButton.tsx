"use client";

import { useState } from "react";
import { PlayIcon, CloseIcon } from "@/components/ui/icons";
import { trackVideo } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";

/**
 * "Watch Video" button that opens a lightweight modal player. Fires
 * trackVideo() on play and on close/complete.
 */
export function WatchVideoButton({
  location = "unknown",
  videoTitle = "LearnMate Academy — How it works",
  label = "Watch Video",
  className,
}: {
  location?: string;
  videoTitle?: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    setOpen(true);
    trackVideo({ videoTitle, action: "play", location });
  }

  function handleClose() {
    setOpen(false);
    trackVideo({ videoTitle, action: "pause", location });
  }

  return (
    <>
      <button
        onClick={handleOpen}
        className={cn(
          "group inline-flex items-center gap-3 font-semibold text-slate-900",
          className,
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-600 shadow-lg transition-transform group-hover:scale-110">
          <PlayIcon className="h-5 w-5" />
        </span>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={videoTitle}
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title={videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
