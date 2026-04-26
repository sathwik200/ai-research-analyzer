import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, User, ArrowRight, Key, UserPlus, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const Login = ({ onLogin, initialMode = 'login', onBack }) => {
  const [isLoginMode, setIsLoginMode] = useState(initialMode === 'login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !password) return;
    
    if (!isLoginMode) {
      const strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?\":{}|<>]).{8,}$");
      if (!strongRegex.test(password)) {
        setError("Password must be at least 8 chars, contain an uppercase, a lowercase, a number, and a special character.");
        return;
      }
    }
    
    setIsSubmitting(true);
    setError(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
    const endpoint = isLoginMode ? '/login' : '/signup';
    
    try {
      const response = await axios.post(`${API_URL}${endpoint}`, {
        username: name,
        password: password
      });
      
      // If success
      onLogin(isLoginMode ? response.data.username : name);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred. Make sure backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError(null);
    setName('');
    setPassword('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass-card" 
      style={{ maxWidth: '450px', margin: '60px auto', position: 'relative' }}
    >
      <button 
        onClick={onBack}
        style={{ position: 'absolute', top: '24px', left: '24px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem' }}
      >
        ← Back
      </button>

      <div style={{ textAlign: 'center', marginBottom: '32px', marginTop: '20px' }}>
        <motion.div
          key={isLoginMode ? 'login-icon' : 'signup-icon'}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
          style={{ width: '64px', height: '64px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid rgba(59, 130, 246, 0.3)' }}
        >
          {isLoginMode ? <Lock size={30} color="#60a5fa" /> : <UserPlus size={30} color="#10b981" />}
        </motion.div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={isLoginMode ? 'login-text' : 'signup-text'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
              {isLoginMode ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              {isLoginMode ? 'Enter your details to access the analyzer' : 'Sign up to start analyzing your profile'}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px', position: 'relative' }}>
          <User size={20} color="var(--text-secondary)" style={{ position: 'absolute', top: '14px', left: '16px' }} />
          <input 
            type="text" 
            className="input-field" 
            placeholder="Username" 
            style={{ paddingLeft: '48px' }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: '24px', position: 'relative' }}>
          <Key size={20} color="var(--text-secondary)" style={{ position: 'absolute', top: '14px', left: '16px' }} />
          <input 
            type={showPassword ? "text" : "password"} 
            className="input-field" 
            placeholder="Password" 
            style={{ paddingLeft: '48px', paddingRight: '48px' }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={4}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{ position: 'absolute', top: '14px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            {showPassword ? <EyeOff size={20} color="var(--text-secondary)" /> : <Eye size={20} color="var(--text-secondary)" />}
          </button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ marginBottom: '20px', color: '#fca5a5', background: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid var(--danger)', fontSize: '0.9rem' }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit" 
          className="btn" 
          style={{ width: '100%', padding: '16px', background: isLoginMode ? '' : 'linear-gradient(135deg, #10b981, #059669)' }}
          disabled={!name || !password || isSubmitting}
        >
          {isSubmitting ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              style={{ width: '24px', height: '24px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }}
            />
          ) : (
            <>{isLoginMode ? 'Login' : 'Sign Up'} <ArrowRight size={20} /></>
          )}
        </motion.button>
      </form>

      <div style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>
          {isLoginMode ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={toggleMode}
            style={{ color: 'var(--accent-color)', cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}
          >
            {isLoginMode ? 'Sign up' : 'Login'}
          </span>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
