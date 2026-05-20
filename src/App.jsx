import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import ResumeUploader from './components/ResumeUploader';
import AnalysisResults from './components/AnalysisResults';
import ResumeOptimizer from './components/ResumeOptimizer';
import MockInterview from './components/MockInterview';
import JobRecommendations from './components/JobRecommendations';
import IntegrationSettings from './components/IntegrationSettings';

import { authService, dbService } from './services/firebase';
import { aiService } from './services/gemini';
import { ShieldCheck, CloudLightning, LogIn } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Dashboard Navigation State
  const [activeTab, setActiveTab] = useState('analyser'); // analyser, optimizer, interview, jobs, settings
  
  // Resumes list & analysis focus
  const [resumes, setResumes] = useState([]);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [resumesLoading, setResumesLoading] = useState(false);
  
  // Theme Management
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('resumeai_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Track Firebase Auth Changes
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange((firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      
      if (firebaseUser) {
        setShowAuthModal(false);
        // Load past uploads
        loadUserResumes(firebaseUser.uid);
      } else {
        setResumes([]);
        setAnalysisResults(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Update HTML Theme Attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('resumeai_theme', theme);
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  const loadUserResumes = async (userId) => {
    setResumesLoading(true);
    try {
      const data = await dbService.getResumes(userId);
      setResumes(data);
    } catch (err) {
      console.error('Failed to load resumes:', err);
    } finally {
      setResumesLoading(false);
    }
  };

  const handleAnalysisComplete = async (resumeText, targetJd) => {
    if (!user) return;
    
    try {
      // Trigger AI service
      const analysis = await aiService.analyzeResume(resumeText, targetJd);
      
      // Save parsed report details to database
      const resumeRecord = {
        id: 'res_' + Date.now(),
        createdAt: new Date().toISOString(),
        atsScore: analysis.atsScore,
        matchScore: analysis.matchScore,
        parsedData: analysis.parsedData,
        keywords: analysis.keywords,
        reviews: analysis.reviews
      };

      await dbService.saveResume(user.uid, resumeRecord);
      
      // Update local listing states
      setResumes(prev => [resumeRecord, ...prev]);
      setAnalysisResults(resumeRecord);
    } catch (err) {
      console.error('Analysis saving failure:', err);
      alert('An error occurred during analysis: ' + err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
      window.location.reload(); // Hard clean module hooks
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Content swapping dispatcher
  const renderTabContent = () => {
    switch (activeTab) {
      case 'analyser':
        if (analysisResults) {
          return (
            <AnalysisResults 
              results={analysisResults} 
              onReupload={() => setAnalysisResults(null)} 
            />
          );
        }
        return (
          <div style={styles.tabWrapper}>
            <ResumeUploader onAnalysisComplete={handleAnalysisComplete} />
            {resumes.length > 0 && (
              <div style={styles.historySection} className="anim-fade-in">
                <div style={styles.historyHeader}>
                  <ShieldCheck size={18} color="var(--color-purple)" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Your Scanned History</h3>
                </div>
                <div style={styles.historyList}>
                  {resumes.map(r => (
                    <div 
                      key={r.id} 
                      onClick={() => setAnalysisResults(r)} 
                      style={styles.historyCard}
                      className="glass-card"
                    >
                      <div style={styles.historyName}>
                        {r.parsedData.name || 'Resume Profile'}
                        <span style={styles.historyDate}>{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div style={styles.historyScores}>
                        <span className="badge badge-success" style={{ background: 'rgba(16, 185, 129, 0.08)', color: '#34d399' }}>
                          ATS: {r.atsScore}
                        </span>
                        {r.matchScore !== null && (
                          <span className="badge badge-info" style={{ background: 'rgba(6, 182, 212, 0.08)', color: '#06b6d4' }}>
                            Match: {r.matchScore}%
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      
      case 'optimizer':
        return <ResumeOptimizer />;
        
      case 'interview':
        return <MockInterview user={user} resumes={resumes} />;
        
      case 'jobs':
        return <JobRecommendations resumes={resumes} />;
        
      case 'settings':
        return <IntegrationSettings />;
        
      default:
        return <ResumeUploader onAnalysisComplete={handleAnalysisComplete} />;
    }
  };

  if (authLoading) {
    return (
      <div style={styles.loadingScreen}>
        <CloudLightning size={42} color="var(--color-purple)" className="spin" style={{ marginBottom: '16px' }} />
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', letterSpacing: '-0.02em' }}>Initializing ResumeAI Sandbox</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Securing parsing hooks and database simulator...</p>
      </div>
    );
  }

  // Render Landing Page if no user authenticated
  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        {/* Navigation Navbar */}
        <nav style={styles.navbar} className="glass-card">
          <div style={styles.navLogo}>
            <CloudLightning size={20} color="#7C3AED" />
            <span style={{ fontWeight: '800', fontSize: '1.15rem' }} className="text-gradient">ResumeAI</span>
          </div>
          <button onClick={() => setShowAuthModal(true)} style={styles.loginNavBtn}>
            <LogIn size={14} /> Log In
          </button>
        </nav>

        <LandingPage onGetStarted={() => setShowAuthModal(true)} />

        {showAuthModal && (
          <AuthModal 
            onAuthSuccess={() => setShowAuthModal(false)} 
            onClose={() => setShowAuthModal(false)} 
          />
        )}
      </div>
    );
  }

  // Render Dashboard
  return (
    <Dashboard 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      theme={theme} 
      setTheme={setTheme}
      onLogout={handleLogout}
    >
      {renderTabContent()}
    </Dashboard>
  );
}

const styles = {
  loadingScreen: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: '#080810',
    color: '#ffffff',
  },
  navbar: {
    height: '64px',
    margin: '15px 15px 0 15px',
    padding: '0 25px',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-sm)',
    zIndex: 10,
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  loginNavBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderRadius: '8px',
    border: '1px solid var(--glass-border)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontWeight: '600',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  tabWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  historySection: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  historyHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderBottom: '1px solid var(--glass-border)',
    paddingBottom: '10px',
  },
  historyList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px',
  },
  historyCard: {
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
  },
  historyName: {
    display: 'flex',
    flexDirection: 'column',
    fontWeight: '600',
    fontSize: '0.9rem',
    gap: '4px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    maxWidth: '70%',
  },
  historyDate: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    fontWeight: 'normal',
  },
  historyScores: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    alignItems: 'flex-end',
  }
};
