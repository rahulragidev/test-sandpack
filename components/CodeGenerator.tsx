'use client';

import React, { useState } from 'react';
import { Sandpack } from '@codesandbox/sandpack-react';

export default function CodeGenerator() {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [files, setFiles] = useState<Record<string, string>>({
        '/App.js': `import React from 'react';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px' }}>
      <h1>Welcome</h1>
      <p>Enter a prompt to generate an app (e.g., "Create a counter" or "todo list")</p>
    </div>
  );
}`
    });

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setLoading(true);
        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt }),
            });

            const data = await response.json();
            if (data.files) {
                setFiles(data.files);
            }
        } catch (error) {
            console.error('Failed to generate:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <div className="mb-8">
                <form onSubmit={handleGenerate} className="flex gap-4">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe the app you want to build..."
                        className="flex-1 p-3 border rounded-lg border-gray-300 bg-white text-black placeholder:text-gray-500 dark:bg-gray-900 dark:text-white dark:border-gray-700 dark:placeholder:text-gray-400"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? 'Generating...' : 'Generate'}
                    </button>
                </form>
            </div>

            <div className="border rounded-xl overflow-hidden shadow-lg">
                <Sandpack
                    template="react"
                    files={files}
                    theme="dark"
                    options={{
                        showLineNumbers: true,
                        showInlineErrors: true,
                        wrapContent: true,
                        editorHeight: 500,
                    }}
                />
            </div>
        </div>
    );
}

