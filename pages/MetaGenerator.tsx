
import React, { useState } from 'react';
import { generateMetaTags } from '../services/geminiService';
import { MetaResult } from '../types';

const MetaGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MetaResult | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const data = await generateMetaTags(topic);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold text-gray-900">Meta Tag Magic</h2>
        <p className="text-gray-500">Perfectly crafted snippets for Search Engines and Social Media.</p>
      </div>

      <form onSubmit={handleGenerate} className="flex gap-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="What's your page about? (e.g. 'Ultimate Guide to Dog Training')"
          className="flex-grow p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none bg-white shadow-sm"
        />
        <button
          disabled={loading}
          className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-purple-700 disabled:opacity-50 transition-all shadow-md"
        >
          {loading ? 'Optimizing...' : 'Generate Meta Tags'}
        </button>
      </form>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-4">Search Engine Snippet</h3>
            <div className="space-y-1">
              <span className="text-sm text-blue-800 hover:underline cursor-pointer block truncate font-medium">{result.title}</span>
              <p className="text-sm text-green-700 truncate">https://yourdomain.com/ ...</p>
              <p className="text-sm text-gray-600 line-clamp-2">{result.description}</p>
            </div>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Meta Title ({result.title.length}/60)</label>
                <div className="bg-gray-50 p-3 rounded-lg text-gray-800 text-sm border border-gray-100 mt-1">{result.title}</div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Meta Description ({result.description.length}/160)</label>
                <div className="bg-gray-50 p-3 rounded-lg text-gray-800 text-sm border border-gray-100 mt-1">{result.description}</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-4">Social (Open Graph)</h3>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <img src="https://picsum.photos/seed/social/400/200" alt="OG Preview" className="w-full h-32 object-cover" />
              <div className="p-4 bg-gray-50">
                <p className="text-xs text-gray-400 uppercase">yourdomain.com</p>
                <h4 className="text-md font-bold text-gray-900 truncate">{result.ogTitle}</h4>
                <p className="text-sm text-gray-600 line-clamp-1">{result.ogDescription}</p>
              </div>
            </div>
            <div className="pt-4 space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Focus Keywords</label>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw, i) => (
                  <span key={i} className="bg-purple-50 text-purple-600 text-xs px-2 py-1 rounded font-medium border border-purple-100">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetaGenerator;
