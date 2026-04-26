import { motion } from 'framer-motion';
import { Target, FileSearch, Route, Compass, ArrowRight } from 'lucide-react';

const LandingPage = ({ onNavigateToAuth }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10 }}>
      {/* Navigation Header */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: '800' }}
        >
          <div style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', padding: '8px', borderRadius: '12px' }}>
            <Compass size={28} color="white" />
          </div>
          <span style={{ background: 'linear-gradient(to right, #fff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AI Carrer Gap Analyzer
          </span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ display: 'flex', gap: '16px' }}
        >
          <button 
            className="btn" 
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }}
            onClick={() => onNavigateToAuth('login')}
          >
            Log In
          </button>
          <button 
            className="btn" 
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
            onClick={() => onNavigateToAuth('signup')}
          >
            Sign Up Free
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px' }}
        >
          <h1 style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '24px' }}>
            Bridge the Gap Between You and Your <span style={{ color: '#60a5fa' }}>Dream Role</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Our AI-powered engine analyzes your resume against the exact requirements of top tech giants like Google, Meta, and Amazon to generate a personalized study roadmap.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn" 
            style={{ padding: '20px 40px', fontSize: '1.2rem', borderRadius: '999px', boxShadow: '0 0 40px rgba(59, 130, 246, 0.4)' }}
            onClick={() => onNavigateToAuth('signup')}
          >
            Start Analyzing Now <ArrowRight size={24} />
          </motion.button>
        </motion.div>

        {/* Feature Cards */}
        <div style={{ display: 'flex', gap: '30px', marginTop: '100px', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1200px' }}>
          {[
            { title: "AI Resume Parsing", desc: "Upload your PDF and our engine instantly extracts your core competencies and tech stack.", icon: <FileSearch size={32} color="#60a5fa" /> },
            { title: "Targeted Scoring", desc: "Compare your skills point-by-point against the secret criteria of FAANG companies.", icon: <Target size={32} color="#f59e0b" /> },
            { title: "Personalized Roadmap", desc: "Don't just see your gaps. Get a week-by-week curriculum to master exactly what you're missing.", icon: <Route size={32} color="#10b981" /> }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (idx * 0.2), duration: 0.6 }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderColor: 'rgba(96, 165, 250, 0.5)' }}
              className="glass-card feature-card"
              style={{ flex: '1 1 300px', maxWidth: '350px', textAlign: 'left', transition: 'all 0.3s ease' }}
            >
              <div style={{ background: 'rgba(255,255,255,0.05)', display: 'inline-flex', padding: '16px', borderRadius: '16px', marginBottom: '24px' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
