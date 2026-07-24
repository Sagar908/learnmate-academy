"use client";

import { Button } from "@/components/ui/Button";
import { DownloadIcon } from "@/components/ui/icons";
import { trackDownload } from "@/lib/tracking/events";

/**
 * "Download Brochure" button — fires trackDownload() then (placeholder) would
 * trigger the real file download.
 */
export function DownloadBrochureButton({
  location = "unknown",
  variant = "outline",
  size = "md",
  fileName = "LearnMate-Academy-Brochure.pdf",
  label = "Download Brochure",
}: {
  location?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  fileName?: string;
  label?: string;
}) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() =>
        trackDownload({ fileName, fileType: "pdf", location })
      }
    >
      <DownloadIcon className="h-5 w-5" />
      {label}
    </Button>
  );
}
