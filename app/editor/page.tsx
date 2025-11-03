"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import CodeEditor from "@/components/CodeEditor";
import Preview from "@/components/Preview";
import ChatPanel from "@/components/ChatPanel";
import { useEditorStore } from "@/lib/store";

export default function EditorPage() {
  const { generatePreview, files } = useEditorStore();

  // Auto-generate preview when files change
  useEffect(() => {
    const timer = setTimeout(() => {
      generatePreview();
    }, 500);
    return () => clearTimeout(timer);
  }, [files, generatePreview]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex overflow-hidden">
          <CodeEditor />
          <Preview />
        </div>
        <ChatPanel />
      </div>
    </div>
  );
}
