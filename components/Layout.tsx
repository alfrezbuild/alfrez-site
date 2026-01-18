
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="bg-slate-950 p-2.5 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-xl shadow-slate-200">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-2xl font-black text-slate-900 tracking-tighter">
                  Alfrez
                </span>
              </Link>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-10">
              <Link to="/" className={`text-sm font-black tracking-tight transition-colors ${isActive('/') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>
                Services
              </Link>
              <div className="h-4 w-px bg-slate-200"></div>
              <Link to="/tools" className={`text-sm font-black tracking-tight transition-colors ${isActive('/tools') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>
                Free Tools
              </Link>
              <Link to="/keyword-research" className={`text-sm font-black tracking-tight transition-colors ${isActive('/keyword-research') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>
                Keyword Explorer
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link to="/" className="hidden sm:block text-sm font-black text-slate-500 hover:text-slate-900 transition-colors">
                Contact
              </Link>
              <Link to="/" className="bg-slate-950 text-white px-7 py-3 rounded-2xl text-sm font-black hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-24 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 text-center md:text-left">
            <div className="col-span-1 md:col-span-2 space-y-8">
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter">Alfrez</h3>
              <p className="text-slate-500 max-w-sm font-bold text-lg leading-relaxed">
                Automating the mundane. Engineering the complex. Deploying for free.
              </p>
              <div className="flex justify-center md:justify-start gap-4">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all cursor-pointer shadow-sm">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-8 uppercase text-xs tracking-[0.4em]">Products</h4>
              <ul className="space-y-5">
                <li><Link to="/tools" className="text-sm font-black text-slate-500 hover:text-indigo-600 transition-colors">Tool Directory</Link></li>
                <li><Link to="/keyword-research" className="text-sm font-black text-slate-500 hover:text-indigo-600 transition-colors">Keyword Research</Link></li>
                <li><Link to="/title-generator" className="text-sm font-black text-slate-500 hover:text-indigo-600 transition-colors">Title Optimizer</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-8 uppercase text-xs tracking-[0.4em]">Contact</h4>
              <ul className="space-y-5">
                <li className="text-sm font-black text-slate-500 cursor-pointer hover:text-indigo-600">Hire for Automation</li>
                <li className="text-sm font-black text-slate-500 cursor-pointer hover:text-indigo-600">Custom Webapps</li>
                <li className="text-sm font-black text-slate-500 cursor-pointer hover:text-indigo-600">Email Me</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-sm font-black tracking-wide">
              © {new Date().getFullYear()} ALFREZ ENGINEERING. BUILT FOR THE FUTURE.
            </p>
            <div className="flex gap-10">
              <span className="text-xs text-slate-400 font-black hover:text-slate-900 transition-colors cursor-pointer uppercase tracking-widest">Privacy</span>
              <span className="text-xs text-slate-400 font-black hover:text-slate-900 transition-colors cursor-pointer uppercase tracking-widest">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
