import { create } from 'zustand';

export interface File {
  id: string;
  name: string;
  content: string;
  language: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface EditorStore {
  files: File[];
  activeFileId: string | null;
  messages: Message[];
  isGenerating: boolean;
  previewHtml: string;

  // File actions
  addFile: (file: File) => void;
  updateFile: (id: string, content: string) => void;
  deleteFile: (id: string) => void;
  setActiveFile: (id: string) => void;

  // Chat actions
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  setGenerating: (generating: boolean) => void;
  clearMessages: () => void;

  // Preview actions
  updatePreview: (html: string) => void;
  generatePreview: () => void;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  files: [
    {
      id: '1',
      name: 'index.html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vibe Coding Platform</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            text-align: center;
            color: white;
            padding: 2rem;
        }
        h1 {
            font-size: 4rem;
            margin: 0;
            animation: fadeIn 1s ease-out;
        }
        p {
            font-size: 1.5rem;
            opacity: 0.9;
            animation: fadeIn 1s ease-out 0.3s backwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>✨ Welcome to Vibe Coding! ✨</h1>
        <p>Start coding with AI-powered assistance</p>
    </div>
</body>
</html>`,
      language: 'html',
    },
    {
      id: '2',
      name: 'style.css',
      content: `/* Add your amazing styles here! */
body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}`,
      language: 'css',
    },
    {
      id: '3',
      name: 'script.js',
      content: `// Add your awesome JavaScript here!
console.log('Welcome to Vibe Coding Platform! 🚀');

// Example: Add interactivity to your page
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded and ready! ✨');
});`,
      language: 'javascript',
    },
  ],
  activeFileId: '1',
  messages: [],
  isGenerating: false,
  previewHtml: '',

  addFile: (file) =>
    set((state) => ({
      files: [...state.files, file],
      activeFileId: file.id,
    })),

  updateFile: (id, content) =>
    set((state) => ({
      files: state.files.map((file) =>
        file.id === id ? { ...file, content } : file
      ),
    })),

  deleteFile: (id) =>
    set((state) => {
      const newFiles = state.files.filter((file) => file.id !== id);
      const newActiveId =
        state.activeFileId === id
          ? newFiles.length > 0
            ? newFiles[0].id
            : null
          : state.activeFileId;
      return {
        files: newFiles,
        activeFileId: newActiveId,
      };
    }),

  setActiveFile: (id) =>
    set(() => ({
      activeFileId: id,
    })),

  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
        },
      ],
    })),

  setGenerating: (generating) =>
    set(() => ({
      isGenerating: generating,
    })),

  clearMessages: () =>
    set(() => ({
      messages: [],
    })),

  updatePreview: (html) =>
    set(() => ({
      previewHtml: html,
    })),

  generatePreview: () => {
    const state = get();
    const htmlFile = state.files.find((f) => f.name === 'index.html');
    const cssFile = state.files.find((f) => f.name === 'style.css');
    const jsFile = state.files.find((f) => f.name === 'script.js');

    if (htmlFile) {
      let html = htmlFile.content;

      // Inject CSS
      if (cssFile && cssFile.content.trim()) {
        html = html.replace(
          '</head>',
          `<style>${cssFile.content}</style></head>`
        );
      }

      // Inject JS
      if (jsFile && jsFile.content.trim()) {
        html = html.replace(
          '</body>',
          `<script>${jsFile.content}</script></body>`
        );
      }

      set({ previewHtml: html });
    }
  },
}));
