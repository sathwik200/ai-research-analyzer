import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, File, Briefcase, Plus, Check } from 'lucide-react';

const POPULAR_SKILLS = [
  "Python", "Java", "C++", "JavaScript", "React", 
  "Node.js", "SQL", "AWS", "Docker", "Kubernetes",
  "System Design", "Machine Learning", "FastAPI"
];

const InputSection = ({ onAnalyzeFile, onAnalyzeManual, isLoading }) => {
  const [tab, setTab] = useState('upload'); // 'upload' or 'manual'
  const [file, setFile] = useState(null);
  const [company, setCompany] = useState('Amazon_SDE');
  const [dragActive, setDragActive] = useState(false);
  
  // Manual Skills state
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState('');

  // Drag and Drop Handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') setFile(droppedFile);
      else alert('Please upload a PDF file');
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
  };

  // Skill Selection Handlers
  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const addCustomSkill = (e) => {
    e.preventDefault();
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleSubmit = () => {
    if (tab === 'upload' && file && company) {
      onAnalyzeFile(file, company);
    } else if (tab === 'manual' && selectedSkills.length > 0 && company) {
      onAnalyzeManual(selectedSkills, company);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card" 
      style={{ maxWidth: '650px', margin: '0 auto', marginBottom: '40px' }}
    >
      <h2 className="section-title">
        <Briefcase size={24} color="#60a5fa" /> Target Profile Setup
      </h2>
      
      <div style={{ marginBottom: '32px' }}>
        <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)', fontWeight: '500' }}>Target Company & Role</label>
        <select 
          className="input-field" 
          value={company} 
          onChange={(e) => setCompany(e.target.value)}
          style={{ fontSize: '1.1rem' }}
        >
          <option value="Amazon_SDE">Amazon - Software Development Engineer</option>
          <option value="Google_SWE">Google - Software Engineer</option>
          <option value="Meta_SWE">Meta - Software Engineer</option>
          <option value="Apple_iOS">Apple - iOS Engineer</option>
          <option value="Netflix_Senior_Dev">Netflix - Senior Developer</option>
          <option value="Microsoft_SDE">Microsoft - Software Engineer</option>
          <option value="Startup_FullStack">Startup - Full Stack Developer</option>
        </select>
      </div>

      <div className="tabs">
        <button 
          className={`tab-btn ${tab === 'upload' ? 'active' : ''}`}
          onClick={() => setTab('upload')}
        >
          Upload Resume
        </button>
        <button 
          className={`tab-btn ${tab === 'manual' ? 'active' : ''}`}
          onClick={() => setTab('manual')}
        >
          Select Skills Manually
        </button>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div 
              className={`file-drop-area ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <UploadCloud size={56} color={dragActive ? "var(--accent-color)" : "var(--text-secondary)"} />
              {file ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                  <File size={24} color="#10b981" />
                  <span style={{ fontWeight: '600' }}>{file.name}</span>
                </div>
              ) : (
                <div>
                  <p style={{ marginBottom: '10px', fontWeight: '600', fontSize: '1.2rem' }}>Drag & Drop your resume</p>
                  <p style={{ color: 'var(--text-secondary)' }}>PDF documents only</p>
                </div>
              )}
              <input 
                type="file" 
                accept=".pdf" 
                onChange={handleChange} 
                style={{ display: 'none' }} 
                id="file-upload" 
              />
              <label htmlFor="file-upload" className="btn" style={{ marginTop: '16px', background: 'rgba(255,255,255,0.1)' }}>
                Browse Files
              </label>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="manual"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ marginBottom: '20px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Select your top skills from the popular list below:</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {POPULAR_SKILLS.map(skill => (
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={skill} 
                    className={`skill-chip ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                    onClick={() => toggleSkill(skill)}
                  >
                    {selectedSkills.includes(skill) && <Check size={14} />}
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
            
            <form onSubmit={addCustomSkill} style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Type a custom skill and press enter..." 
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
              />
              <button type="submit" className="btn" style={{ padding: '0 20px' }} disabled={!customSkill.trim()}>
                <Plus size={20} />
              </button>
            </form>

            {selectedSkills.length > 0 && (
              <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>Your Toolkit:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedSkills.map(skill => (
                    <span key={skill} className="tag" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {skill} 
                      <span style={{ cursor: 'pointer', opacity: 0.7 }} onClick={() => toggleSkill(skill)}>×</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={!(isLoading || (tab === 'upload' && !file) || (tab === 'manual' && selectedSkills.length === 0)) ? { scale: 1.02 } : {}}
        whileTap={!(isLoading || (tab === 'upload' && !file) || (tab === 'manual' && selectedSkills.length === 0)) ? { scale: 0.98 } : {}}
        className="btn" 
        style={{ width: '100%', marginTop: '32px', padding: '18px', fontSize: '1.1rem' }}
        onClick={handleSubmit}
        disabled={isLoading || (tab === 'upload' && !file) || (tab === 'manual' && selectedSkills.length === 0)}
      >
        {isLoading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            style={{ width: '24px', height: '24px', border: '3px solid white', borderTopColor: 'transparent', borderRadius: '50%' }}
          />
        ) : (
          <>Generate Gap Analysis</>
        )}
      </motion.button>
    </motion.div>
  );
};

export default InputSection;
