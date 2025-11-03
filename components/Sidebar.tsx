"use client";

import { File, Plus, Trash2, FileText, FileCode } from "lucide-react";
import { useEditorStore } from "@/lib/store";
import { cn, generateId, getLanguageFromFilename } from "@/lib/utils";
import { useState } from "react";

export default function Sidebar() {
  const { files, activeFileId, setActiveFile, addFile, deleteFile } = useEditorStore();
  const [isAddingFile, setIsAddingFile] = useState(false);
  const [newFileName, setNewFileName] = useState("");

  const handleAddFile = () => {
    if (newFileName.trim()) {
      const file = {
        id: generateId(),
        name: newFileName,
        content: "",
        language: getLanguageFromFilename(newFileName),
      };
      addFile(file);
      setNewFileName("");
      setIsAddingFile(false);
    }
  };

  const getFileIcon = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase();
    if (['html', 'css', 'js', 'jsx', 'ts', 'tsx'].includes(ext || '')) {
      return <FileCode className="w-4 h-4" />;
    }
    return <FileText className="w-4 h-4" />;
  };

  return (
    <div className="w-64 border-r border-white/10 bg-black/20 backdrop-blur-sm flex flex-col">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-300">FILES</h2>
        <button
          onClick={() => setIsAddingFile(true)}
          className="p-1.5 hover:bg-white/10 rounded transition-colors"
          title="Add new file"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {isAddingFile && (
          <div className="mb-2 p-2 bg-white/5 rounded-lg">
            <input
              type="text"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddFile();
                if (e.key === 'Escape') {
                  setIsAddingFile(false);
                  setNewFileName("");
                }
              }}
              placeholder="filename.ext"
              className="w-full bg-transparent border border-white/20 rounded px-2 py-1 text-sm focus:outline-none focus:border-purple-500"
              autoFocus
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleAddFile}
                className="flex-1 px-2 py-1 bg-purple-600 rounded text-xs hover:bg-purple-700 transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAddingFile(false);
                  setNewFileName("");
                }}
                className="flex-1 px-2 py-1 bg-white/10 rounded text-xs hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {files.map((file) => (
          <div
            key={file.id}
            className={cn(
              "group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors mb-1",
              activeFileId === file.id
                ? "bg-purple-600/20 border border-purple-500/30"
                : "hover:bg-white/5"
            )}
            onClick={() => setActiveFile(file.id)}
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {getFileIcon(file.name)}
              <span className="text-sm truncate">{file.name}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Delete ${file.name}?`)) {
                  deleteFile(file.id);
                }
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
              title="Delete file"
            >
              <Trash2 className="w-3 h-3 text-red-400" />
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/10 text-xs text-gray-400">
        <div className="flex items-center gap-2 mb-2">
          <File className="w-4 h-4" />
          <span>{files.length} file{files.length !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  );
}
