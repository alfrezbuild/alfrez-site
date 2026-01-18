
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ToolsIndex from './pages/ToolsIndex';
import KeywordResearch from './pages/KeywordResearch';
import TitleOptimizer from './pages/TitleOptimizer';
import MetaGenerator from './pages/MetaGenerator';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<ToolsIndex />} />
          <Route path="/keyword-research" element={<KeywordResearch />} />
          <Route path="/title-generator" element={<TitleOptimizer />} />
          <Route path="/meta-generator" element={<MetaGenerator />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
