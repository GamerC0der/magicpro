"use client";

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { ClearModal } from '@/components/modals/ClearModal';

export default function EditPage() {
  const [html, setHtml] = useState(`<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background: #f5f5f5;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            text-align: center;
        }
        p {
            color: #666;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to My Website</h1>
        <p>This is a sample HTML page. You can edit the code on the left and see the preview on the right!</p>
        <p>Try changing the styles, adding new elements, or modifying the content.</p>
    </div>
</body>
</html>`);
  const [showClearModal, setShowClearModal] = useState(false);

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setHtml(value);
    }
  };

  const handleClearConfirm = () => {
    setHtml('');
    setShowClearModal(false);
  };

  return (
    <div className="h-screen flex bg-gray-100">
      <div className="w-16 bg-gray-800 flex flex-col items-center py-4 border-r border-gray-600">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setShowClearModal(true)}
            className="w-12 h-12 bg-gray-700 hover:bg-gray-600 text-white rounded-lg flex items-center justify-center transition-colors"
            title="Clear"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
        <div className="flex-1"></div>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => window.history.back()}
            className="w-12 h-12 bg-gray-700 hover:bg-gray-600 text-white rounded-lg flex items-center justify-center transition-colors"
            title="Back"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5"></path>
              <path d="M12 19l-7-7 7-7"></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col border-r border-gray-300">
        <div className="bg-gray-800 text-white px-4 py-2 text-sm font-mono border-b border-gray-600">
          HTML Editor
        </div>
        <div className="flex-1">
          <Editor
            height="100%"
            language="html"
            value={html}
            onChange={handleEditorChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: false,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              wordWrap: 'on',
              tabSize: 2,
              insertSpaces: true,
            }}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-gray-800 text-white px-4 py-2 text-sm font-mono border-b border-gray-600">
          Live Preview
        </div>
        <div className="flex-1 bg-white overflow-auto">
          <iframe
            srcDoc={html}
            className="w-full h-full border-0"
            title="HTML Preview"
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </div>
      </div>

      <ClearModal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleClearConfirm}
        theme="dark"
      />
    </div>
  );
}
