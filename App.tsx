import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AssetDetail from './pages/AssetDetail';
import Screener from './pages/Screener';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-64 relative">
        <Header />
        <main className="flex-1 p-6 mt-16 overflow-y-auto">
            {children}
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/asset/:id" element={<AssetDetail />} />
          <Route path="/screener" element={<Screener />} />
          {/* Routes reusing Screener with pre-set filters could go here, 
              but for simplicity we just route general links to Screener */}
          <Route path="/assets/*" element={<Navigate to="/screener" replace />} />
          <Route path="/news" element={<div className="text-center mt-20 text-slate-500">News Feed Module (Coming Soon)</div>} />
          <Route path="/ai-insights" element={<div className="text-center mt-20 text-slate-500">AI Chat Interface (Coming Soon)</div>} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;