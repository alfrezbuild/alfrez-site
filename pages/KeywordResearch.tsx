
import React, { useState } from 'react';
import { getKeywordSuggestions } from '../services/geminiService';
import { KeywordResult } from '../types';

const KeywordResearch: React.FC = () => {
  const [seed, setSeed] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<KeywordResult[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seed.trim()) return;
    setLoading(true);
    try {
      const data = await getKeywordSuggestions(seed);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold text-gray-900">Keyword Explorer</h2>
        <p className="text-gray-500">Uncover hidden opportunities and high-traffic search terms.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          placeholder="Enter a topic or seed keyword (e.g. 'vegan recipes')"
          className="flex-grow p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white shadow-sm"
        />
        <button
          disabled={loading}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>

      {results.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Research Results for "{seed}"</h3>
          <div className="grid grid-cols-1 gap-4">
            {results.map((res, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-indigo-100 transition-colors">
                <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                  <div>
                    <span className="text-lg font-bold text-indigo-600">{res.keyword}</span>
                    <span className="ml-3 px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded uppercase tracking-wider">{res.intent}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-400">Difficulty:</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${res.difficulty > 70 ? 'bg-red-500' : res.difficulty > 40 ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${res.difficulty}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-700">{res.difficulty}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-4">Trend: <span className="text-gray-900 font-medium">{res.volumeTrend}</span></p>
                <div className="flex flex-wrap gap-2">
                  {res.relatedTerms.map((term, j) => (
                    <span key={j} className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-medium">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default KeywordResearch;
