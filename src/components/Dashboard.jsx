import React, { useState } from 'react';
import { 
  FileText, 
  Cpu, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Menu, 
  ChevronLeft,
  User,
  Sparkles,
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
        className="glass-card"
      >
        <div style={styles.sidebarHeader}>
          {!collapsed && (
            <div style={styles.logoText}>
              <CloudLightning size={22} color="#7C3AED" />
              <span className="text-gradient" style={{ fontWeight: '800', fontSize: '1.25rem' }}>ResumeAI</span>
            </div>
          )}
          {collapsed && (
            <div style={styles.logoTextCollapsed}>
              <CloudLightning size={22} color="#7C3AED" />
            </div>
          )}
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            style={styles.collapseBtn}
            className="btn btn-secondary"
          >
            {collapsed ? <ChevronLeft size={14} style={{ transform: 'rotate(180deg)' }} /> : <ChevronLeft size={14} />}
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
                    background: isActive ? 'var(--color-purple-glow)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    borderColor: isActive ? 'rgba(124, 58, 237, 0.25)' : 'transparent'
                  }}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={18} color={isActive ? '#a78bfa' : 'var(--text-secondary)'} style={{ flexShrink: 0 }} />
                  {!collapsed && <span style={styles.navLabel}>{item.label}</span>}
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
                <User size={16} color="#7C3AED" />
              </div>
            )}
            {!collapsed && (
              <div style={styles.userInfo}>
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
            <LogOut size={16} color="#ef4444" style={{ flexShrink: 0 }} />
            {!collapsed && <span style={{ color: '#ef4444', fontWeight: '500' }}>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Layout Area */}
      <div 
        style={{ 
          ...styles.mainShell, 
          marginLeft: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)' 
        }}
      >
        {/* Header bar */}
        <header style={styles.header} className="glass-card">
          <div style={styles.headerLeft}>
            <h2 style={styles.headerTitle}>
              {menuItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
            </h2>
          </div>

          <div style={styles.headerRight}>
            
            {/* Connection badge */}
            <div style={styles.connectionBadgeContainer}>
              {isRealCloud ? (
                <div style={styles.badgeCloud} title="Connected to Google Firebase Cloud Storage">
                  <Database size={13} color="#34d399" />
                  <span>Cloud Active</span>
                </div>
              ) : (
                <div style={styles.badgeSim} title="Running in simulated offline localstorage sandbox">
                  <Database size={13} color="#06B6D4" />
                  <span>Simulator</span>
                </div>
              )}
            </div>

            {/* Dark/Light Toggler */}
            <button onClick={handleThemeToggle} style={styles.themeBtn} className="btn btn-secondary">
              {theme === 'dark' ? <Sun size={16} color="#fbbf24" /> : <Moon size={16} color="#64748b" />}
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
    top: '15px',
    left: '15px',
    bottom: '15px',
    height: 'calc(100vh - 30px)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 100,
    borderRadius: '16px',
    overflow: 'hidden',
    padding: '20px 10px',
    transition: 'width var(--transition-speed) cubic-bezier(0.16, 1, 0.3, 1)',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
  },
  sidebarHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 8px 25px 8px',
    borderBottom: '1px solid var(--glass-border)',
    position: 'relative',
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
    padding: '4px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-tertiary)',
    cursor: 'pointer',
    position: 'absolute',
    right: '-15px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--glass-border)',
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
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid transparent',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  navLabel: {
    fontSize: '0.88rem',
    fontWeight: '500',
  },
  sidebarFooter: {
    borderTop: '1px solid var(--glass-border)',
    paddingTop: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.01)',
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1px solid var(--glass-border)',
  },
  avatarPlaceholder: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--color-purple-glow)',
    border: '1px solid rgba(124, 58, 237, 0.2)',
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
    fontWeight: '600',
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
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 14px',
    borderRadius: '10px',
    border: 'none',
    background: 'rgba(239, 68, 68, 0.05)',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    transition: 'all 0.25s ease',
  },
  mainShell: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    position: 'relative',
    transition: 'margin-left var(--transition-speed) cubic-bezier(0.16, 1, 0.3, 1)',
  },
  header: {
    height: 'var(--header-height)',
    margin: '15px 15px 0 15px',
    borderRadius: '16px',
    padding: '0 25px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    boxShadow: '0 4px 20px 0 var(--shadow-sm)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  connectionBadgeContainer: {
    display: 'flex',
  },
  badgeCloud: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '5px 10px',
    borderRadius: '6px',
    background: 'rgba(16, 185, 129, 0.08)',
    border: '1px solid rgba(16, 185, 129, 0.15)',
    color: '#34d399',
    fontSize: '0.78rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  badgeSim: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '5px 10px',
    borderRadius: '6px',
    background: 'rgba(6, 182, 212, 0.08)',
    border: '1px solid rgba(6, 182, 212, 0.15)',
    color: '#06b6d4',
    fontSize: '0.78rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  themeBtn: {
    padding: '8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  contentBody: {
    flex: 1,
    padding: '15px',
    overflowY: 'auto',
    position: 'relative',
  }
};
