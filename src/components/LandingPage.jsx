import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  FileText, 
  Cpu, 
  MessageSquare, 
  Zap, 
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';

export default function LandingPage({ onGetStarted }) {
  const [demoState, setDemoState] = useState('idle'); // idle -> parsing -> parsed
  const [parsingProgress, setParsingProgress] = useState(0);

  const startDemoParsing = () => {
    setDemoState('parsing');
    setParsingProgress(0);
    const interval = setInterval(() => {
      setParsingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDemoState('parsed');
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  return (
    <div style={styles.container} className="anim-fade-in">
      
      {/* Background Orbs */}
      <div style={styles.glowOrb1} />
      <div style={styles.glowOrb2} />

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={styles.badgeContainer}>
          <div style={styles.sparkleBadge} className="anim-pulse">
            <Sparkles size={13} color="var(--color-accent)" style={{ marginRight: '6px' }} />
            <span>AI-Powered ATS Optimizations</span>
          </div>
        </div>
        
        <h1 style={styles.heroTitle}>
          Land more interviews with <br />
          <span className="text-gradient" style={{ fontWeight: '900' }}>AI Resume Analytics</span>
        </h1>
        
        <p style={styles.heroSubtitle}>
          ResumeAI automatically parses your resume in-browser, computes accurate ATS scoring, 
          detects keyword gaps against target descriptions, and prepares you for mock recruiter interviews.
        </p>

        <div style={styles.ctaGroup}>
          <button onClick={onGetStarted} className="btn btn-primary" style={styles.ctaMain}>
            Start Analysing For Free
            <ArrowRight size={16} />
          </button>
          <a href="#features" className="btn btn-secondary" style={styles.ctaSec}>
            Explore Features
          </a>
        </div>
      </header>

      {/* Interactive Showcase Mockup Card */}
      <section style={styles.showcase}>
        <div style={styles.mockupContainer} className="glass-card anim-float gradient-border-glow">
          <div style={styles.mockupHeader}>
            <div style={styles.dots}>
              <div style={{ ...styles.dot, backgroundColor: '#ff5f56' }} />
              <div style={{ ...styles.dot, backgroundColor: '#ffbd2e' }} />
              <div style={{ ...styles.dot, backgroundColor: '#27c93f' }} />
            </div>
            <div style={styles.mockupTitle}>ATS Scanner Sandbox</div>
            <div style={{ width: '40px' }} />
          </div>

          <div style={styles.mockupBody}>
            {demoState === 'idle' && (
              <div style={styles.demoIdle} className="anim-fade-in">
                <FileText size={48} color="var(--color-primary)" style={{ marginBottom: '16px', filter: 'drop-shadow(0 0 10px var(--color-primary-glow))' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '8px' }}>Test the AI Engine instantly</h4>
                <p style={styles.demoText}>
                  Experience how the in-browser PDF parser maps skills and calculates ATS scoring in real time.
                </p>
                <button onClick={startDemoParsing} className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
                  <Zap size={13} /> Run Interactive Demo
                </button>
              </div>
            )}

            {demoState === 'parsing' && (
              <div style={styles.demoParsing} className="anim-fade-in">
                <Cpu size={36} color="var(--color-secondary)" className="spin" style={{ marginBottom: '16px', filter: 'drop-shadow(0 0 8px var(--color-secondary-glow))' }} />
                <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: '700' }}>
                  Extracting elements & scanning keyword gaps...
                </div>
                <div style={styles.progressBarBg}>
                  <div style={{ ...styles.progressBarFill, width: `${parsingProgress}%` }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700' }}>{parsingProgress}% completed</div>
              </div>
            )}

            {demoState === 'parsed' && (
              <div style={styles.demoParsed} className="anim-fade-in">
                <div style={styles.parsedHeader}>
                  <div style={styles.parsedUser}>
                    <div style={styles.avatar}>JD</div>
                    <div>
                      <h5 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-primary)' }}>Jane Doe</h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>Senior React Engineer</span>
                    </div>
                  </div>
                  <div style={styles.parsedScore} className="anim-pulse">
                    <div style={styles.scoreText}>85</div>
                    <span style={{ fontSize: '0.58rem', color: 'var(--color-success)', fontWeight: '800', letterSpacing: '0.08em' }}>ATS SCORE</span>
                  </div>
                </div>

                <div style={styles.parsedDetails}>
                  <div style={styles.detailBlock}>
                    <span style={styles.detailTitle}>Identified Core Skills</span>
                    <div style={styles.skillsList}>
                      {['React', 'TypeScript', 'Node.js', 'Redux', 'Git'].map(s => (
                        <span key={s} style={styles.miniSkillBadge}>{s}</span>
                      ))}
                    </div>
                  </div>

                  <div style={styles.detailBlock}>
                    <span style={styles.detailTitle}>Detected Keyword Gaps</span>
                    <div style={styles.gapsList}>
                      <span style={styles.gapItem}><Zap size={12} color="var(--color-warning)" style={{ filter: 'drop-shadow(0 0 4px var(--color-warning))' }} /> System Design</span>
                      <span style={styles.gapItem}><Zap size={12} color="var(--color-warning)" style={{ filter: 'drop-shadow(0 0 4px var(--color-warning))' }} /> Docker</span>
                    </div>
                  </div>
                </div>

                <button onClick={() => setDemoState('idle')} style={styles.resetBtn}>
                  Reset Sandbox Demo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" style={styles.featuresSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Everything you need to <span className="text-gradient">succeed</span></h2>
          <p style={styles.sectionSubtitle}>
            Our application wraps advanced parser code, structured NLP algorithms, and custom mock interviews into one powerful platform.
          </p>
        </div>

        <div style={styles.featureGrid}>
          
          <div style={styles.featureCard} className="glass-card gradient-border-glow">
            <div style={styles.featureIconContainerPurple}>
              <FileText size={20} color="var(--color-primary)" />
            </div>
            <h4 style={styles.featureTitle}>In-Browser PDF Parsing</h4>
            <p style={styles.featureDesc}>
              No server-side uploads required. We parse your PDF text directly in the sandbox for absolute privacy.
            </p>
          </div>

          <div style={styles.featureCard} className="glass-card gradient-border-glow">
            <div style={styles.featureIconContainerCyan}>
              <Cpu size={20} color="var(--color-secondary)" />
            </div>
            <h4 style={styles.featureTitle}>Job Description Matcher</h4>
            <p style={styles.featureDesc}>
              Paste a target job description to instantly calculate overlap metrics and identify exactly which keywords you are missing.
            </p>
          </div>

          <div style={styles.featureCard} className="glass-card gradient-border-glow">
            <div style={styles.featureIconContainerPurple}>
              <MessageSquare size={20} color="var(--color-accent)" />
            </div>
            <h4 style={styles.featureTitle}>Mock Recruiter Interviews</h4>
            <p style={styles.featureDesc}>
              Conduct live, interactive mock interviews with our AIRecruiter coach based on your resume achievements and target JD.
            </p>
          </div>

          <div style={styles.featureCard} className="glass-card gradient-border-glow">
            <div style={styles.featureIconContainerCyan}>
              <TrendingUp size={20} color="var(--color-success)" />
            </div>
            <h4 style={styles.featureTitle}>ATS Score Audit</h4>
            <p style={styles.featureDesc}>
              Receive specific audits on action verbs, metric quantification, passive sentences, and page length guidelines.
            </p>
          </div>

        </div>
      </section>

      {/* Footer CTA */}
      <section style={styles.footerCTA}>
        <div style={styles.footerGlass} className="glass-card anim-pulse gradient-border-glow">
          <h3 style={styles.footerCTATitle}>Ready to optimize your application?</h3>
          <p style={styles.footerCTASub}>
            Connect your own Firebase credentials and Google Gemini Key to launch a permanent, cloud-powered job search workspace.
          </p>
          <button onClick={onGetStarted} className="btn btn-accent" style={styles.ctaAccent}>
            Launch Dashboard <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      <footer style={styles.footerBottom}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>
          © 2026 ResumeAI. Engineered with Vanilla CSS, Firebase Cloud Firestore, and Google Gemini.
        </p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    padding: '0 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
  glowOrb1: {
    position: 'absolute',
    top: '100px',
    left: '-200px',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, var(--color-primary-glow) 0%, transparent 70%)',
    zIndex: -1,
  },
  glowOrb2: {
    position: 'absolute',
    top: '400px',
    right: '-200px',
    width: '600px',
    height: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, var(--color-secondary-glow) 0%, transparent 70%)',
    zIndex: -1,
  },
  hero: {
    textAlign: 'center',
    padding: '100px 10px 40px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '850px',
    gap: '24px',
  },
  badgeContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  sparkleBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '8px 18px',
    borderRadius: '9999px',
    background: 'var(--color-primary-glow)',
    border: '1px solid hsla(var(--primary-hue), 90%, 58%, 0.15)',
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    boxShadow: 'var(--shadow-sm)',
  },
  heroTitle: {
    fontSize: '3.8rem',
    fontWeight: '900',
    lineHeight: '1.15',
    letterSpacing: '-0.03em',
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.65',
    maxWidth: '720px',
    fontWeight: '500',
  },
  ctaGroup: {
    display: 'flex',
    gap: '16px',
    marginTop: '10px',
  },
  ctaMain: {
    padding: '14px 30px',
    fontSize: '0.98rem',
  },
  ctaSec: {
    padding: '14px 30px',
    fontSize: '0.98rem',
    textDecoration: 'none',
  },
  showcase: {
    width: '100%',
    maxWidth: '580px',
    margin: '30px 0 80px 0',
  },
  mockupContainer: {
    padding: '0',
    overflow: 'hidden',
  },
  mockupHeader: {
    padding: '16px 24px',
    background: 'rgba(0,0,0,0.02)',
    borderBottom: '1px solid var(--glass-border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dots: {
    display: 'flex',
    gap: '8px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  mockupTitle: {
    fontSize: '0.78rem',
    fontWeight: '800',
    color: 'var(--text-muted)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  mockupBody: {
    padding: '36px',
    minHeight: '280px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-secondary)',
  },
  demoIdle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px',
    maxWidth: '340px',
  },
  demoText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '12px',
    fontWeight: '500',
  },
  demoParsing: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '14px',
    width: '100%',
  },
  progressBarBg: {
    width: '80%',
    height: '6px',
    borderRadius: '3px',
    background: 'var(--bg-tertiary)',
    overflow: 'hidden',
    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)',
  },
  progressBarFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent), var(--color-secondary))',
    transition: 'width 0.1s linear',
  },
  demoParsed: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  parsedHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--glass-border)',
    paddingBottom: '16px',
  },
  parsedUser: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  avatar: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    background: 'var(--color-primary-glow)',
    border: '1.5px solid var(--color-primary)',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '900',
    fontSize: '0.9rem',
    boxShadow: 'var(--shadow-sm)',
  },
  parsedScore: {
    textAlign: 'center',
    background: 'hsla(142, 72%, 40%, 0.08)',
    border: '1px solid hsla(142, 72%, 40%, 0.18)',
    borderRadius: '14px',
    padding: '8px 16px',
    boxShadow: '0 0 15px hsla(142, 72%, 40%, 0.05)',
  },
  scoreText: {
    fontSize: '1.45rem',
    fontWeight: '900',
    color: 'var(--color-success)',
    lineHeight: '1',
  },
  parsedDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  detailBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  detailTitle: {
    fontSize: '0.72rem',
    fontWeight: '800',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  skillsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  miniSkillBadge: {
    padding: '5px 12px',
    borderRadius: '8px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--glass-border)',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
    boxShadow: 'var(--shadow-sm)',
  },
  gapsList: {
    display: 'flex',
    gap: '20px',
  },
  gapItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    fontWeight: '700',
  },
  resetBtn: {
    alignSelf: 'center',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: '0.75rem',
    cursor: 'pointer',
    textDecoration: 'underline',
    fontWeight: '600',
    transition: 'color 0.2s',
  },
  featuresSection: {
    width: '100%',
    padding: '80px 0',
    borderTop: '1px solid var(--glass-border)',
  },
  sectionHeader: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '60px',
  },
  sectionTitle: {
    fontSize: '2.4rem',
    fontWeight: '900',
    letterSpacing: '-0.02em',
  },
  sectionSubtitle: {
    color: 'var(--text-secondary)',
    lineHeight: '1.65',
    maxWidth: '680px',
    fontSize: '1.02rem',
    fontWeight: '500',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '30px',
    width: '100%',
  },
  featureCard: {
    padding: '36px 30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  featureIconContainerPurple: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    background: 'var(--color-primary-glow)',
    border: '1px solid hsla(var(--primary-hue), 90%, 58%, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  featureIconContainerCyan: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    background: 'var(--color-secondary-glow)',
    border: '1px solid hsla(var(--secondary-hue), 95%, 45%, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  featureTitle: {
    fontSize: '1.15rem',
    fontWeight: '800',
  },
  featureDesc: {
    fontSize: '0.88rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontWeight: '500',
  },
  footerCTA: {
    width: '100%',
    paddingBottom: '80px',
  },
  footerGlass: {
    padding: '70px 40px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '18px',
  },
  footerCTATitle: {
    fontSize: '2rem',
    fontWeight: '900',
    letterSpacing: '-0.02em',
  },
  footerCTASub: {
    color: 'var(--text-secondary)',
    fontSize: '1.02rem',
    maxWidth: '620px',
    lineHeight: '1.6',
    marginBottom: '10px',
    fontWeight: '500',
  },
  ctaAccent: {
    padding: '14px 30px',
    fontSize: '0.98rem',
  },
  footerBottom: {
    padding: '40px 0',
    borderTop: '1px solid var(--glass-border)',
    width: '100%',
    textAlign: 'center',
  }
};
