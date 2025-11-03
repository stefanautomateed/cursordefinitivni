"use client";

import { useEffect } from "react";
import { Eye, RefreshCw } from "lucide-react";
import { useEditorStore } from "@/lib/store";

export default function Preview() {
  const { previewHtml, generatePreview } = useEditorStore();

  useEffect(() => {
    generatePreview();
  }, [generatePreview]);

  return (
    <div className="flex-1 flex flex-col bg-black/20">
      <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-black/40">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-medium">Live Preview</span>
        </div>
        <button
          onClick={generatePreview}
          className="p-1.5 hover:bg-white/10 rounded transition-colors"
          title="Refresh preview"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 bg-white">
        <iframe
          key={previewHtml}
          srcDoc={previewHtml}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin"
          title="Preview"
        />
      </div>
    </div>
  );
}
