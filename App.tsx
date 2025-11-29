import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ClientUpload } from './pages/ClientUpload';
import { AccountantDashboard } from './pages/AccountantDashboard';

// Simple Landing Page for the prototype to direct traffic
const LandingPage = () => (
  <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-slate-50 p-4">
    <div className="max-w-2xl text-center space-y-8">
      <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
        Secure Tax Document Portal
      </h1>
      <p className="text-xl text-slate-600">
        Select a role to view the prototype interface.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <a 
          href="#/client/upload" 
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-accent hover:bg-blue-600 md:py-4 md:text-lg md:px-10 transition-all shadow-md hover:shadow-lg"
        >
          I am a Client
        </a>
        <a 
          href="#/accountant/dashboard" 
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-accent bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10 transition-all"
        >
          I am an Accountant
        </a>
      </div>

      <div className="mt-12 p-6 bg-white rounded-lg border border-slate-200 text-left text-sm text-slate-500">
        <p className="font-semibold mb-2">Prototype Notes:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Tech Stack:</strong> React, TypeScript, Tailwind CSS.</li>
          <li><strong>Storage:</strong> Uses <code>localStorage</code> to simulate Vercel Blob and MongoDB persistence.</li>
          <li><strong>Authentication:</strong> Skipped for prototype (uses hardcoded 'CPA-CLIENT-8821').</li>
          <li><strong>Uploads:</strong> Drag & drop functionality is active. Files are stored as temporary Blob URLs in browser memory.</li>
        </ul>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/client/upload" element={<ClientUpload />} />
          <Route path="/accountant/dashboard" element={<AccountantDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;