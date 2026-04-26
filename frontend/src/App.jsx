import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Login from './components/Login';
import InputSection from './components/InputSection';
import ResultsDashboard from './components/ResultsDashboard';
import CustomCursor from './components/CustomCursor';
import LandingPage from './components/LandingPage';

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'auth', 'dashboard'
  const [authMode, setAuthMode] = useState('login');
  const [userName, setUserName] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = (name) => {
    setUserName(name);
    setView('dashboard');
  };

  const handleNavigateToAuth = (mode) => {
    setAuthMode(mode);
    setView('auth');
  };

  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  const handleAnalyzeFile = async (file, company) => {
    setIsLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('company_role', company);

    try {
      const response = await axios.post(`${API_URL}/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setAnalysisData(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred while analyzing the resume. Make sure the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeManual = async (skills, company) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API_URL}/analyze_manual`, {
        skills: skills,
        company_role: company
      });
      setAnalysisData(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred during manual analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CustomCursor />
      <div className="bg-grid"></div>
      
      {/* Creative floating background orbs */}
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: 'fixed', top: '10%', left: '15%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0, pointerEvents: 'none' }}
      />
      <motion.div 
        animate={{ y: [0, 40, 0], x: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: 'fixed', bottom: '10%', right: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0, pointerEvents: 'none' }}
      />
      
      <div className="app-container">
        {view === 'dashboard' && (
          <header className="header">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              AI Carrer Gap Analyzer
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Welcome, {userName}! Configure your profile below.
            </motion.p>
          </header>
        )}

        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div key="landing" exit={{ opacity: 0, y: -20 }}>
              <LandingPage onNavigateToAuth={handleNavigateToAuth} />
            </motion.div>
          ) : view === 'auth' ? (
            <motion.div key="auth" exit={{ opacity: 0, scale: 0.95 }}>
              <Login 
                onLogin={handleLogin} 
                initialMode={authMode} 
                onBack={() => setView('landing')}
              />
            </motion.div>
          ) : !analysisData ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <InputSection 
                onAnalyzeFile={handleAnalyzeFile} 
                onAnalyzeManual={handleAnalyzeManual}
                isLoading={isLoading} 
              />
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="glass-card" 
                  style={{ maxWidth: '650px', margin: '0 auto 24px', borderLeft: '4px solid var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}
                >
                  <p style={{ color: '#fca5a5' }}>{error}</p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            >
              <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                <button 
                  className="btn" 
                  onClick={() => setAnalysisData(null)} 
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}
                >
                  ← Configure Another Profile
                </button>
              </div>
              <ResultsDashboard data={analysisData} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
