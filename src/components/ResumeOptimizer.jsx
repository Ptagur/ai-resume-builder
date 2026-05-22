import React, { useState } from 'react';
import { 
  Sparkles, 
  RefreshCw, 
  Copy, 
  Check, 
  Flame, 
  Award, 
  Gauge 
} from 'lucide-react';
import { aiService } from '../services/gemini';

export default function ResumeOptimizer() {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [copiedId, setCopiedId] = useState('');

  const handleOptimize = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setLoading(true);
    setResults(null);
    setCopiedId('');

    try {
      const data = await aiService.optimizeBulletPoint(inputText);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  return (
    <div style={styles.container} className="anim-fade-in">
      <div style={styles.header}>
        <h1 style={styles.title}>Bullet <span className="text-gradient">Optimizer</span></h1>
        <p style={styles.subtitle}>
          Revitalize your resume bullet points. Paste a simple task statement (e.g., "wrote python code for an app") 
          to instantly generate three premium iterations focusing on active phrasing, bold verb selections, and quantified business metrics.
        </p>
      </div>

      <div style={styles.workspace}>
        {/* Input box */}
        <div style={styles.inputCard} className="glass-card gradient-border-glow">
          <form onSubmit={handleOptimize} style={styles.form}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Enter raw task bullet point</label>
              <textarea
                className="form-textarea"
                placeholder="e.g. I worked on a react team and helped build a fast dashboard for clients to manage their funds."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={loading}
                required
                style={{ minHeight: '100px' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading || !inputText.trim()}>
              <Sparkles size={16} />
              <span>{loading ? 'Re-engineering content...' : 'Optimize Accomplishment'}</span>
            </button>
          </form>
        </div>

        {/* Loading placeholder */}
        {loading && (
          <div style={styles.loadingCard} className="glass-card anim-pulse gradient-border-glow">
            <RefreshCw size={24} className="spin" color="var(--color-accent)" />
            <div style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              Restructuring text layers...
            </div>
          </div>
        )}

        {/* Results grid */}
        {results && (
          <div style={styles.resultsGrid} className="anim-fade-in">
            
            {/* Standard Polished */}
            <div style={{ ...styles.resultCard, borderLeft: '5px solid var(--text-muted)' }} className="glass-card result-common">
              <div style={styles.resultHeader}>
                <div style={styles.badgeLabel}>
                  <Gauge size={14} color="var(--text-muted)" />
                  <span style={{ color: 'var(--text-secondary)' }}>Tier 1: Polished (Common)</span>
                </div>
                <div style={styles.cardActions}>
                  <button 
                    onClick={() => handleCopy(results.standard, 'std')} 
                    style={styles.copyBtn}
                    className="copy-click-btn"
                  >
                    {copiedId === 'std' ? <Check size={14} color="var(--color-success)" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              <p style={styles.resultText}>{results.standard}</p>
            </div>

            {/* Action Verb Focused */}
            <div style={{ ...styles.resultCard, borderLeft: '5px solid var(--color-primary)', boxShadow: '0 0 20px hsla(var(--primary-hue), 90%, 58%, 0.05)' }} className="glass-card result-rare">
              <div style={styles.resultHeader}>
                <div style={styles.badgeLabel}>
                  <Flame size={14} color="var(--color-primary)" style={{ filter: 'drop-shadow(0 0 3px var(--color-primary-glow))' }} />
                  <span style={{ color: 'var(--color-primary)', fontWeight: '800' }}>Tier 2: Active Action-Verb (Rare)</span>
                </div>
                <div style={styles.cardActions}>
                  <button 
                    onClick={() => handleCopy(results.actionVerb, 'verb')} 
                    style={styles.copyBtn}
                    className="copy-click-btn"
                  >
                    {copiedId === 'verb' ? <Check size={14} color="var(--color-success)" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              <p style={styles.resultText}>{results.actionVerb}</p>
            </div>

            {/* Quantified Metrics */}
            <div style={{ ...styles.resultCard, borderLeft: '5px solid var(--color-warning)', boxShadow: '0 0 25px hsla(38, 96%, 48%, 0.06)' }} className="glass-card result-legendary">
              <div style={styles.resultHeader}>
                <div style={styles.badgeLabel}>
                  <Award size={14} color="var(--color-warning)" style={{ filter: 'drop-shadow(0 0 3px var(--color-warning))' }} />
                  <span style={{ color: 'var(--color-warning)', fontWeight: '800' }}>Tier 3: Quantified Impact (Legendary)</span>
                </div>
                <div style={styles.cardActions}>
                  <button 
                    onClick={() => handleCopy(results.metricsQuantified, 'metrics')} 
                    style={styles.copyBtn}
                    className="copy-click-btn"
                  >
                    {copiedId === 'metrics' ? <Check size={14} color="var(--color-success)" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              <p style={styles.resultText}>{results.metricsQuantified}</p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '900px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  title: {
    fontSize: '2.2rem',
    fontWeight: '900',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    lineHeight: '1.65',
    fontWeight: '500',
  },
  workspace: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  inputCard: {
    padding: '30px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  submitBtn: {
    padding: '12px 24px',
    fontWeight: '700',
    alignSelf: 'flex-start',
  },
  loadingCard: {
    padding: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
  },
  resultsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  resultCard: {
    padding: '22px 26px',
    background: 'var(--glass-bg)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  resultHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.8rem',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  cardActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  copyBtn: {
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  resultText: {
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
    lineHeight: '1.6',
    fontWeight: '600',
  }
};

// Inject game-rarity highlight styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    .result-common:hover {
      border-color: var(--text-muted) !important;
      box-shadow: var(--shadow-md) !important;
    }
    .result-rare:hover {
      border-color: var(--color-primary) !important;
      box-shadow: 0 0 25px hsla(var(--primary-hue), 90%, 58%, 0.15) !important;
    }
    .result-legendary:hover {
      border-color: var(--color-warning) !important;
      box-shadow: 0 0 30px hsla(38, 96%, 48%, 0.18) !important;
    }
    
    .copy-click-btn:hover {
      transform: scale(1.15) !important;
      background: var(--color-primary-glow) !important;
      color: var(--color-primary) !important;
      border-color: hsla(var(--primary-hue), 90%, 58%, 0.2) !important;
    }
  `;
  document.head.appendChild(style);
}
