import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Target, CheckCircle2, TrendingUp, BookOpen, AlertCircle } from 'lucide-react';

const ResultsDashboard = ({ data }) => {
  const { match_percentage, gaps, recommendations, user_scores, company_scores, extracted_skills } = data;

  // Prepare data for Radar Chart
  const categories = ["DSA", "Projects", "Core CS", "System Design"];
  const chartData = categories.map(cat => ({
    subject: cat,
    A: user_scores[cat] || 0,
    B: company_scores[cat] || 0,
    fullMark: 10,
  }));

  // Determine score color
  const getScoreClass = (score) => {
    if (score >= 80) return 'score-high';
    if (score >= 50) return 'score-med';
    return 'score-low';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Row: Overall Match and Radar Chart */}
      <div className="dashboard-grid">
        <div className="glass-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 className="section-title"><Target size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }}/> Overall Match</h2>
          <div className={`score-circle ${getScoreClass(match_percentage)}`} style={{ margin: '20px auto' }}>
            {Math.round(match_percentage)}%
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>Based on selected company requirements</p>
          
          {extracted_skills && extracted_skills.length > 0 && (
            <div style={{ marginTop: '24px', textAlign: 'left' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Skills Detected:</h4>
              <div>
                {extracted_skills.map((skill, idx) => (
                  <span key={idx} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-card">
          <h2 className="section-title"><TrendingUp size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }}/> Skill Comparison</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="rgba(255,255,255,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fill: 'transparent' }} />
                <Radar name="Company Requirement" dataKey="B" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                <Radar name="Your Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '10px', height: '10px', background: '#3b82f6', borderRadius: '50%' }}></div> You</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '10px', height: '10px', background: '#f59e0b', borderRadius: '50%' }}></div> Target</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Gaps and Roadmap */}
      <div className="dashboard-grid">
        <div className="glass-card">
          <h2 className="section-title"><AlertCircle size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }}/> Gap Analysis</h2>
          {Object.keys(gaps).length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0', color: 'var(--success)' }}>
              <CheckCircle2 size={48} style={{ marginBottom: '16px' }} />
              <p>No major gaps found! You meet the core requirements.</p>
            </div>
          ) : (
            <ul style={{ listStyle: 'none' }}>
              {Object.entries(gaps).map(([category, gapValue]) => (
                <li key={category} style={{ marginBottom: '16px', background: 'rgba(239, 68, 68, 0.1)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--danger)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <strong style={{ fontSize: '1.1rem' }}>{category}</strong>
                    <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>-{gapValue} points</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span>Your Score: {user_scores[category]}</span>
                    <span>Required: {company_scores[category]}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="glass-card">
          <h2 className="section-title"><BookOpen size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }}/> Recommended Roadmap</h2>
          {recommendations.roadmap && recommendations.roadmap.length > 0 ? (
            <div style={{ padding: '10px 0' }}>
              {recommendations.roadmap.map((item, idx) => (
                <div key={idx} className="roadmap-item">
                  <h4>Week {item.week}: {item.focus}</h4>
                  <ul>
                    {item.topics.map((topic, i) => (
                      <li key={i}>
                        <div style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%' }}></div>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px 0' }}>
              Your profile is solid. Keep practicing interview questions!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
