'use client';

import { useState } from 'react';

export default function Home() {
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSummary('');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ notes }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || 'Failed to get summary.');
      }

      const data = await response.json();
      setSummary(data.summary);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Main container: sets a dark gray background and centers content
    <main className="flex min-h-screen flex-col items-center justify-start p-6 md:p-24 bg-gray-900 text-gray-100">
      
      {/* Content wrapper: limits the width for readability */}
      <div className="w-full max-w-2xl">
        
        {/* Header section */}
        <h1 className="text-4xl font-bold text-center mb-2 text-white">
          Meeting Note Summarizer
        </h1>
        <p className="text-lg text-gray-400 text-center mb-8">
          Paste your messy notes below and let AI clean them up.
        </p>

        {/* The main form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Text area for notes */}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={15}
            placeholder="Paste your meeting notes here..."
            className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          {/* Submit button with loading/disabled states */}
          <button
            type="submit"
            disabled={isLoading || notes.trim().length === 0}
            className="w-full p-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md
                       hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900
                       disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Summarizing...' : 'Summarize Notes'}
          </button>
        </form>

        {/* Error message display */}
        {error && (
          <div className="mt-6 p-4 rounded-lg bg-red-900 border border-red-700 text-red-100">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Summary result display */}
        {summary && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Summary:
            </h2>
            {/* 'pre-wrap' preserves the line breaks from the AI's response */}
            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700">
              <pre className="whitespace-pre-wrap font-sans text-gray-200">
                {summary}
              </pre>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}