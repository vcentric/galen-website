"use client";

import { trackEvent } from "@/lib/analytics";

export default function PrintButton({
  contentType,
  contentId,
  label = "Save revision PDF",
  className = "",
}: {
  contentType: string;
  contentId: string;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("pdf_download", { content_type: contentType, content_id: contentId });
        window.print();
      }}
      className={`no-print inline-flex items-center gap-1.5 text-sm font-bold text-[#c94d20] hover:underline ${className}`.trim()}
    >
      {label}
    </button>
  );
}
