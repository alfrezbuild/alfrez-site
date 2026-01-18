
import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; color: string }> = ({ title, desc, icon, color }) => (
  <div className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
    <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:rotate-6 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Home: React.FC = () => {
  return (
    <div className="space-y-32 -mt-8 pb-20">
      {/* MASSIVE HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden rounded-[4rem] bg-slate-950 text-white py-24 shadow-2xl">
        {/* Abstract background elements */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="relative z-10 max-w-7xl space-y-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-500/10 backdrop-blur-xl border border-indigo-500/20 text-indigo-300 text-sm font-black tracking-widest uppercase animate-bounce">
            🎉 Got an idea? I’ll build it!
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none drop-shadow-2xl">
            From n8n Workflows <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">→ custom webapps</span>
          </h1>
          
          <p className="max-w-4xl mx-auto text-xl md:text-3xl text-slate-400 font-medium leading-tight">
            🔧 APIs • Web Scraping • Dashboards — all covered. <br />
            <span className="text-white">Expertly engineered solutions, delivered at lightning speed.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <button className="w-full sm:w-auto bg-white text-slate-950 px-12 py-6 rounded-2xl text-xl font-black hover:bg-indigo-50 transition-all shadow-xl active:scale-95">
              Start Your Project
            </button>
            <Link to="/tools" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/20 px-12 py-6 rounded-2xl text-xl font-black transition-all backdrop-blur-md">
              Try Demo Tools
            </Link>
          </div>

          <div className="pt-16 flex flex-wrap items-center justify-center gap-10 text-slate-500 font-black uppercase text-xs tracking-[0.3em]">
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-indigo-500 rounded-full"></div> Clean Code</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Fast Delivery</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-fuchsia-500 rounded-full"></div> AI Native</span>
          </div>
        </div>
      </section>

      {/* SERVICE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">🛠 Technical <br/> Arsenal</h2>
            <p className="text-lg text-slate-500 font-medium">I don't just write code; I architect systems that work for you 24/7.</p>
            <div className="pt-4">
               <div className="inline-block px-4 py-2 bg-slate-900 text-white rounded-xl font-bold text-sm">Open for Q1 2025 Projects</div>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ServiceCard
              title="n8n Workflows"
              desc="Deep automation connecting thousands of apps with custom logic, error handling, and scalable execution."
              color="bg-orange-500"
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            />
            <ServiceCard
              title="Web Scraping"
              desc="High-performance data extraction from complex websites. Bypassing bot protection and structuring messy data."
              color="bg-indigo-500"
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
            />
          </div>
        </div>
      </section>

      {/* DEPLOYMENT PITCH SECTION */}
      <section className="relative bg-indigo-600 rounded-[4rem] p-12 md:p-24 text-white overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 to-violet-900 opacity-50"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-white font-bold text-sm tracking-widest uppercase">Infrastructure</div>
            <h2 className="text-5xl md:text-7xl font-black leading-tight">💸 Deployment? <br /> I aim for free whenever possible ✨</h2>
            <p className="text-xl md:text-2xl text-indigo-100 font-medium leading-relaxed">
              Why get locked into expensive cloud bills? I specialize in lean architectures that leverage the best free tiers on the market.
            </p>
            <div className="flex flex-wrap gap-4">
              {['Vercel', 'Netlify', 'Cloudflare', 'Supabase', 'Railway', 'GitHub'].map(tag => (
                <span key={tag} className="px-5 py-2 bg-white/10 rounded-2xl font-bold text-sm border border-white/10">{tag}</span>
              ))}
            </div>
          </div>
          <div className="bg-slate-950/50 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-xs">$$</span>
              The "Free Forever" Stack
            </h3>
            <div className="space-y-6">
               {[
                 { label: 'Hosting (Frontend)', price: '$0.00', sub: 'Infinite scale with CDNs' },
                 { label: 'Database (Relational)', price: '$0.00', sub: 'Up to 5GB managed storage' },
                 { label: 'Serverless Functions', price: '$0.00', sub: '1M+ monthly invocations' },
                 { label: 'Asset Storage', price: '$0.00', sub: 'Optimized via R2/S3 tiers' },
               ].map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center group">
                   <div>
                     <p className="font-bold text-slate-100">{item.label}</p>
                     <p className="text-xs text-slate-500">{item.sub}</p>
                   </div>
                   <div className="text-right">
                      <p className="text-emerald-400 font-black text-xl">{item.price}</p>
                      <div className="h-0.5 w-0 group-hover:w-full bg-emerald-400 transition-all duration-300"></div>
                   </div>
                 </div>
               ))}
            </div>
            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/5 text-sm text-indigo-200 italic">
              "My goal is to minimize your recurring costs so you can spend your budget where it matters: Growth."
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="text-center py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-10">
          <h2 className="text-6xl md:text-8xl font-black text-slate-950 tracking-tighter">Ready to scale?</h2>
          <p className="text-xl text-slate-500 font-bold">I’m currently accepting new projects for next month. Let's talk about yours.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
             <button className="px-12 py-6 bg-slate-950 text-white rounded-2xl text-2xl font-black hover:bg-slate-800 transition-all shadow-2xl active:scale-95">
                Book a Consult
             </button>
             <span className="text-slate-400 font-bold">or</span>
             <Link to="/tools" className="text-indigo-600 font-black text-xl hover:underline underline-offset-8">Explore Free Tools →</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
