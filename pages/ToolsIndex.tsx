
import React from 'react';
import { Link } from 'react-router-dom';

const ToolIndexCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; path: string; color: string; tags: string[] }> = ({ title, desc, icon, path, color, tags }) => (
  <Link to={path} className="group flex flex-col bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
    <div className={`${color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
      {icon}
    </div>
    <div className="flex-grow space-y-4">
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-gray-100 group-hover:border-indigo-100 group-hover:text-indigo-400 transition-colors">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-2xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed font-medium">{desc}</p>
    </div>
    <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between text-indigo-600 font-black text-sm">
      <span>Launch Tool</span>
      <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </div>
  </Link>
);

const ToolsIndex: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-20 py-10">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
          Free AI <br/><span className="text-indigo-600">Growth Utilities</span>
        </h1>
        <p className="text-xl text-gray-500 font-medium leading-relaxed">
          I build these tools to showcase what's possible with modern AI. 
          They're free to use, highly optimized, and run on serverless tech.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ToolIndexCard
          title="Keyword Explorer"
          desc="Uncover low-competition keywords with high intent using our custom-tuned LLM researcher."
          path="/keyword-research"
          color="bg-indigo-600"
          tags={['SEO', 'AI', 'Search']}
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
        />
        <ToolIndexCard
          title="Title Optimizer"
          desc="Transform boring headlines into click-magnets using proven psychology and viral frameworks."
          path="/title-generator"
          color="bg-emerald-500"
          tags={['Content', 'CTR', 'Viral']}
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>}
        />
        <ToolIndexCard
          title="Meta Tag Studio"
          desc="Generate perfect search snippets and Open Graph cards for social media visibility."
          path="/meta-generator"
          color="bg-violet-500"
          tags={['Meta', 'Social', 'SEO']}
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>}
        />
      </div>

      <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center space-y-8">
        <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic">Need something custom?</h3>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          I can build a proprietary version of these tools or a completely custom AI agent specifically for your business workflow.
        </p>
        <Link to="/" className="inline-block bg-white text-gray-900 px-12 py-5 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all active:scale-95">
          Get a Custom Build
        </Link>
      </div>
    </div>
  );
};

export default ToolsIndex;
