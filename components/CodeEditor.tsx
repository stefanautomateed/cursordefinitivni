"use client";

import { useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { useEditorStore } from "@/lib/store";
import { FileCode } from "lucide-react";

export default function CodeEditor() {
  const { files, activeFileId, updateFile } = useEditorStore();
  const activeFile = files.find((f) => f.id === activeFileId);

  if (!activeFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-black/20">
        <div className="text-center">
          <FileCode className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No file selected</p>
          <p className="text-sm text-gray-500 mt-2">
            Select a file from the sidebar or create a new one
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-black/20">
      <div className="h-12 border-b border-white/10 flex items-center px-4 bg-black/40">
        <FileCode className="w-4 h-4 text-purple-400 mr-2" />
        <span className="text-sm font-medium">{activeFile.name}</span>
        <span className="ml-auto text-xs text-gray-500 uppercase">
          {activeFile.language}
        </span>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          language={activeFile.language}
          value={activeFile.content}
          onChange={(value) => updateFile(activeFile.id, value || "")}
          theme="vs-dark"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
            lineNumbers: "on",
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: "on",
            bracketPairColorization: {
              enabled: true,
            },
            suggest: {
              preview: true,
            },
            quickSuggestions: {
              other: true,
              comments: true,
              strings: true,
            },
          }}
        />
      </div>
    </div>
  );
}
