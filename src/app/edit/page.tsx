"use client";

import { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import * as Monaco from 'monaco-editor';
import html2canvas from 'html2canvas';
import { ClearModal } from '@/components/modals/ClearModal';
import { Bot, Send, Smartphone, Tablet, Monitor, Camera, Search } from 'lucide-react';
import { useStreamingResponse } from '@/hooks/useStreamingResponse';

export default function EditPage() {
  const [html, setHtml] = useState(`<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background: #1a1a1a;
            color: #e0e0e0;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: #2d2d2d;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        h1 {
            color: #ffffff;
            text-align: center;
        }
        p {
            color: #cccccc;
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

  useEffect(() => {
    const editHtml = localStorage.getItem('editHtml');
    if (editHtml) {
      setHtml(editHtml);
      localStorage.removeItem('editHtml');
    }
  }, []);
  const [showClearModal, setShowClearModal] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{type: 'user' | 'ai', text: string}>>([]);
  const [chatInput, setChatInput] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [isCapturing, setIsCapturing] = useState(false);
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null);

  const {
    isLoading: isChatLoading,
    streamingContent: streamingChatContent,
    processStreamingResponse: processChatResponse,
  } = useStreamingResponse({
    onStreamingContent: (content: string) => {
      const htmlMatch = content.match(/```html\s*([\s\S]*)$/);
      if (htmlMatch) {
        const htmlContent = htmlMatch[1].trim();
        if (htmlContent.length > 50) {
          setHtml(htmlContent);
        }
      }
    }
  });


  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setHtml(value);
    }
  };

  const handleEditorDidMount = (editor: Monaco.editor.IStandaloneCodeEditor) => {
    editorRef.current = editor;
  };

  const handleFindReplace = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.startFindReplaceAction')?.run();
    }
  };

  const handleClearConfirm = () => {
    setHtml('');
    setShowClearModal(false);
  };

  const handleSendMessage = async () => {
    if (chatInput.trim()) {
      const userMessage = chatInput.trim();
      setChatMessages(prev => [...prev, { type: 'user', text: userMessage }]);
      setChatInput('');

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: userMessage,
            currentHtml: html,
          }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        setChatMessages(prev => [...prev, { type: 'ai', text: '' }]);

        let finalContent = await processChatResponse(response);

        const htmlMatch = finalContent.match(/```html\s*([\s\S]*?)\s*```/);
        if (htmlMatch) {
          const finalHtml = htmlMatch[1].trim();
          setHtml(finalHtml);
          finalContent = "Changes applied successfully!";
        }

        setChatMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { type: 'ai', text: finalContent };
          return newMessages;
        });

      } catch (error) {
        console.error('Chat error:', error);
        setChatMessages(prev => [...prev, {
          type: 'ai',
          text: 'Sorry, I encountered an error while processing your message. Please try again.'
        }]);
      }
    }
  };

  const handleChatKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleScreenshot = async () => {
    if (!html.trim()) return;

    setIsCapturing(true);
    try {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '-9999px';
      tempDiv.style.width = previewDevice === 'mobile' ? '375px' : previewDevice === 'tablet' ? '768px' : '1200px';
      tempDiv.style.height = 'auto';
      tempDiv.style.background = 'white';

      document.body.appendChild(tempDiv);

      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(tempDiv, {
        width: previewDevice === 'mobile' ? 375 : previewDevice === 'tablet' ? 768 : 1200,
        height: undefined,
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
      });

      const link = document.createElement('a');
      link.download = `screenshot-${previewDevice}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      document.body.removeChild(tempDiv);

    } catch (error) {
      console.error('Screenshot failed:', error);
      alert('Screenshot failed. Please try again.');
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <div className="h-screen flex bg-gray-100">
      <div className="w-16 bg-gray-800 flex flex-col items-center py-4 border-r border-gray-600">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setShowChat(!showChat)}
            className={`w-12 h-12 ${showChat ? 'bg-blue-600 hover:bg-blue-500' : 'bg-gray-700 hover:bg-gray-600'} text-white rounded-lg flex items-center justify-center transition-colors`}
            title="AI Chat"
          >
            <Bot size={20} />
          </button>
          <button
            onClick={handleFindReplace}
            className="w-12 h-12 bg-gray-700 hover:bg-gray-600 text-white rounded-lg flex items-center justify-center transition-colors"
            title="Find & Replace"
          >
            <Search size={20} />
          </button>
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
          {showChat ? 'AI Chat' : 'HTML Editor'}
        </div>
        <div className="flex-1">
          {showChat ? (
            <div className="bg-gray-900 min-h-full flex flex-col">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-gray-300 mt-8">
                    <Bot size={48} className="mx-auto mb-4 text-gray-500" />
                    <p className="text-lg font-medium mb-2 text-white">AI Chat Assistant</p>
                    <p className="text-sm">Chat with AI to help with your HTML development</p>
                  </div>
                ) : (
                  chatMessages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.type === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 text-gray-100'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {message.type === 'ai' && index === chatMessages.length - 1 && streamingChatContent
                            ? (streamingChatContent.includes('```html')
                                ? 'Applying changes...'
                                : streamingChatContent)
                            : message.text}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-gray-700 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={handleChatKeyPress}
                    placeholder="Ask me about your HTML..."
                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!chatInput.trim() || isChatLoading}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Editor
              height="100%"
              language="html"
              value={html}
              onChange={handleEditorChange}
              onMount={handleEditorDidMount}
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
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-gray-800 text-white px-4 py-2 border-b border-gray-600">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono">Live Preview</span>
            <div className="flex gap-1">
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-2 rounded transition-colors ${
                  previewDevice === 'mobile'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                title="Mobile Preview"
              >
                <Smartphone size={16} />
              </button>
              <button
                onClick={() => setPreviewDevice('tablet')}
                className={`p-2 rounded transition-colors ${
                  previewDevice === 'tablet'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                title="Tablet Preview"
              >
                <Tablet size={16} />
              </button>
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-2 rounded transition-colors ${
                  previewDevice === 'desktop'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                title="Desktop Preview"
              >
                <Monitor size={16} />
              </button>
              <div className="w-px bg-gray-600 mx-1"></div>
              <button
                onClick={handleScreenshot}
                disabled={isCapturing || !html.trim()}
                className={`p-2 rounded transition-colors ${
                  isCapturing
                    ? 'bg-yellow-600 text-white cursor-not-allowed'
                    : !html.trim()
                    ? 'text-gray-500 cursor-not-allowed'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                title="Take Screenshot"
              >
                <Camera size={16} />
              </button>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-black flex items-center justify-center overflow-auto">
          {previewDevice === 'desktop' ? (
            <iframe
              srcDoc={html}
              className="w-full h-full border-0"
              title="HTML Preview"
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          ) : (
            <div className="p-4">
              <div
                className={`bg-white shadow-lg border border-gray-200 rounded-lg overflow-hidden ${
                  previewDevice === 'mobile'
                    ? 'w-80 h-[600px] max-w-[375px]'
                    : 'w-[768px] h-[1024px] max-w-[768px]'
                }`}
              >
                <div className="bg-gray-800 text-white text-xs px-2 py-1 text-center">
                  {previewDevice === 'mobile' ? '375px' : '768px'}
                </div>
                <iframe
                  srcDoc={html}
                  className="w-full h-[calc(100%-28px)] border-0"
                  title="HTML Preview"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>
            </div>
          )}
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
