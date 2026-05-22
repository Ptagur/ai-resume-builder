import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  ChevronLeft,
  User,
  Database,
  CloudLightning
} from 'lucide-react';
import { authService } from '../services/firebase';

export default function Dashboard({ 
  user, 
  activeTab, 
  setActiveTab, 
  theme, 
  setTheme, 
  onLogout,
  children 
}) {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'analyser', label: 'Resume Analyser', icon: FileText },
    { id: 'optimizer', label: 'Bullet Optimizer', icon: Sparkles },
    { id: 'interview', label: 'Mock Interview Coach', icon: MessageSquare },
    { id: 'jobs', label: 'Job Recommender', icon: TrendingUp },
    { id: 'settings', label: 'Integrations Panel', icon: Settings },
  ];

  const handleThemeToggle = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  const isRealCloud = authService.isRealFirebase();

  return (
    <div style={styles.container}>
      
      {/* Sidebar Navigation */}
      <aside 
        style={{ 
          ...styles.sidebar, 
          width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)' 
        }}
        className="glass-card gradient-border-glow"
      >
        <div style={styles.sidebarHeader}>
          {!collapsed ? (
            <div style={styles.logoText} className="anim-fade-in">
              <CloudLightning size={24} color="var(--color-primary)" className="anim-float" />
              <span className="text-gradient" style={{ fontWeight: '900', fontSize: '1.35rem', letterSpacing: '-0.03em' }}>ResumeAI</span>
            </div>
          ) : (
            <div style={styles.logoTextCollapsed} className="anim-fade-in">
              <CloudLightning size={24} color="var(--color-primary)" className="anim-float" />
            </div>
          )}
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            style={styles.collapseBtn}
            className="btn-secondary"
          >
            <ChevronLeft size={13} style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.4s' }} />
          </button>
        </div>

        <nav style={styles.nav}>
          <div style={styles.navGroup}>
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    ...styles.navItem,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    background: isActive ? 'var(--color-primary-glow)' : 'transparent',
                    color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
                    borderColor: isActive ? 'hsla(var(--primary-hue), 90%, 58%, 0.15)' : 'transparent',
                    transform: isActive ? 'scale(1.02)' : 'none'
                  }}
                  className="nav-menu-btn"
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={18} color={isActive ? 'var(--color-primary)' : 'var(--text-muted)'} style={{ flexShrink: 0 }} />
                  {!collapsed && <span style={{ ...styles.navLabel, fontWeight: isActive ? '700' : '600' }}>{item.label}</span>}
                  {isActive && !collapsed && <div style={styles.activeDot} />}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Sidebar Footer User Details */}
        <div style={styles.sidebarFooter}>
          <div style={{ ...styles.userCard, justifyContent: collapsed ? 'center' : 'flex-start' }}>
            {user?.photoURL ? (
              <img src={user.photoURL} alt="Avatar" style={styles.avatar} />
            ) : (
              <div style={styles.avatarPlaceholder}>
                <User size={15} color="var(--color-primary)" />
              </div>
            )}
            {!collapsed && (
              <div style={styles.userInfo} className="anim-fade-in">
                <div style={styles.userName}>{user?.displayName || 'Developer Account'}</div>
                <div style={styles.userEmail}>{user?.email || 'guest@resumeai.io'}</div>
              </div>
            )}
          </div>
          
          <button 
            onClick={onLogout} 
            style={{ ...styles.logoutBtn, justifyContent: collapsed ? 'center' : 'flex-start' }}
            title="Log Out"
          >
            <LogOut size={15} color="var(--color-danger)" style={{ flexShrink: 0 }} />
            {!collapsed && <span style={{ color: 'var(--color-danger)', fontWeight: '700', fontSize: '0.85rem' }}>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Layout Area */}
      <div 
        style={{ 
          ...styles.mainShell, 
          marginLeft: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
          paddingLeft: collapsed ? '30px' : '40px'
        }}
      >
        {/* Header bar */}
        <header style={styles.header} className="glass-card">
          <div style={styles.headerLeft}>
            <h2 style={styles.headerTitle} className="text-gradient">
              {menuItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
            </h2>
          </div>

          <div style={styles.headerRight}>
            
            {/* Connection badge */}
            <div style={styles.connectionBadgeContainer}>
              {isRealCloud ? (
                <div style={styles.badgeCloud} title="Connected to Google Firebase Cloud Storage">
                  <span style={styles.badgePulseEmerald} />
                  <Database size={13} color="var(--color-success)" />
                  <span>Cloud Active</span>
                </div>
              ) : (
                <div style={styles.badgeSim} title="Running in simulated offline localstorage sandbox">
                  <span style={styles.badgePulseCyan} />
                  <Database size={13} color="var(--color-secondary)" />
                  <span>Simulator</span>
                </div>
              )}
            </div>

            {/* Dark/Light Toggler */}
            <button onClick={handleThemeToggle} style={styles.themeBtn} className="btn-secondary">
              {theme === 'dark' ? <Sun size={16} className="sun-icon" /> : <Moon size={16} className="moon-icon" />}
            </button>

          </div>
        </header>

        {/* Content render body */}
        <main style={styles.contentBody}>
          {children}
        </main>
      </div>

    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
  },
  sidebar: {
    position: 'fixed',
    top: '20px',
    left: '20px',
    bottom: '20px',
    height: 'calc(100vh - 40px)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 100,
    borderRadius: '24px',
    overflow: 'hidden',
    padding: '24px 14px',
    transition: 'width var(--transition-speed) cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  sidebarHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 6px 25px 6px',
    borderBottom: '1px solid var(--glass-border)',
    position: 'relative',
    minHeight: '65px',
  },
  logoText: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoTextCollapsed: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
  },
  collapseBtn: {
    padding: '7px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-tertiary)',
    cursor: 'pointer',
    position: 'absolute',
    right: '-22px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--glass-border)',
    transition: 'all 0.3s ease',
  },
  nav: {
    flex: 1,
    paddingTop: '25px',
    overflowY: 'auto',
  },
  navGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '13px 18px',
    borderRadius: '16px',
    border: '1px solid transparent',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    position: 'relative',
  },
  navLabel: {
    fontSize: '0.88rem',
  },
  activeDot: {
    position: 'absolute',
    right: '16px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-primary)',
    boxShadow: '0 0 10px var(--color-primary)',
  },
  sidebarFooter: {
    borderTop: '1px solid var(--glass-border)',
    paddingTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px',
    borderRadius: '12px',
    background: 'rgba(0,0,0,0.01)',
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1.5px solid var(--color-primary)',
  },
  avatarPlaceholder: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--color-primary-glow)',
    border: '1px solid hsla(var(--primary-hue), 90%, 58%, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  userName: {
    fontSize: '0.85rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
  },
  userEmail: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    fontWeight: '500',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '13px 18px',
    borderRadius: '16px',
    border: 'none',
    background: 'rgba(239, 68, 68, 0.05)',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    transition: 'all 0.3s ease',
  },
  mainShell: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    position: 'relative',
    transition: 'all var(--transition-speed) cubic-bezier(0.34, 1.56, 0.64, 1)',
    paddingRight: '20px',
  },
  header: {
    height: 'var(--header-height)',
    margin: '20px 0 0 0',
    borderRadius: '20px',
    padding: '0 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-sm)',
    zIndex: 10,
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: '1.45rem',
    fontWeight: '900',
    letterSpacing: '-0.03em',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  connectionBadgeContainer: {
    display: 'flex',
  },
  badgeCloud: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 14px',
    borderRadius: '10px',
    background: 'hsla(142, 72%, 40%, 0.06)',
    border: '1px solid hsla(142, 72%, 40%, 0.15)',
    color: 'var(--color-success)',
    fontSize: '0.78rem',
    fontWeight: '800',
    letterSpacing: '0.01em',
    position: 'relative',
  },
  badgeSim: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 14px',
    borderRadius: '10px',
    background: 'var(--color-secondary-glow)',
    border: '1px solid hsla(var(--secondary-hue), 95%, 45%, 0.15)',
    color: 'var(--color-secondary)',
    fontSize: '0.78rem',
    fontWeight: '800',
    letterSpacing: '0.01em',
    position: 'relative',
  },
  badgePulseEmerald: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--color-success)',
    boxShadow: '0 0 8px var(--color-success)',
    display: 'inline-block',
  },
  badgePulseCyan: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--color-secondary)',
    boxShadow: '0 0 8px var(--color-secondary)',
    display: 'inline-block',
  },
  themeBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    border: '1px solid var(--glass-border)',
    background: 'var(--bg-tertiary)',
    transition: 'all 0.3s ease',
    padding: 0,
  },
  contentBody: {
    flex: 1,
    padding: '20px 0',
    overflowY: 'auto',
    position: 'relative',
  }
};

// Inject custom hover animations for sidebar menus into head
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    .nav-menu-btn:hover {
      background: var(--bg-tertiary) !important;
      color: var(--text-primary) !important;
      transform: translateX(4px) scale(1.01) !important;
    }
    
    .sun-icon {
      color: #fbbf24;
      filter: drop-shadow(0 0 4px #fbbf24);
      animation: rotate-sun 12s linear infinite;
    }
    .moon-icon {
      color: #64748b;
      transition: transform 0.3s;
    }
    .themeBtn:hover .moon-icon {
      transform: rotate(-25deg) scale(1.1);
      color: var(--color-primary);
    }
    
    @keyframes rotate-sun {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}
