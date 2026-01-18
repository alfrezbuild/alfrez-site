
import React, { useState } from 'react';
import { generateCatchyTitles } from '../services/geminiService';
import { TitleIdea } from '../types';

const TitleOptimizer: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<TitleIdea[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const data = await generateCatchyTitles(topic);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold text-gray-900">Title Optimizer</h2>
        <p className="text-gray-500">Transform generic titles into high-CTR powerhouses.</p>
      </div>

      <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="What is your article about? (e.g. 'how to make money')"
          className="flex-grow p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none bg-white shadow-sm"
        />
        <button
          disabled={loading}
          className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-md whitespace-nowrap"
        >
          {loading ? 'Generating...' : 'Optimize Headlines'}
        </button>
      </form>

      {results.length > 0 && (
        <div className="grid grid-cols-1 gap-6">
          {results.map((idea, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-all">
              <div className="space-y-2 flex-grow">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    {idea.type}
                  </span>
                  <span className="text-xs text-gray-400">SEO Score: {idea.score}/100</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 leading-snug">{idea.title}</h4>
              </div>
              <button
                onClick={() => copyToClipboard(idea.title)}
                className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors bg-gray-50 px-4 py-2 rounded-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                Copy
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TitleOptimizer;
