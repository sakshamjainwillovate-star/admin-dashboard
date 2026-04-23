import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import '../styles/dashboard.css';

const DashboardHeader = () => {
  return (
    <header className="glass" style={{
      height: 'var(--header-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      marginBottom: '2rem',
      position: 'sticky',
      top: '1rem',
      zIndex: 90,
      marginRight: '1rem', // Space from right edge
      marginLeft: 'calc(var(--sidebar-width) + 1rem)' // Space from sidebar
    }}>
      <div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Dashboard Overview</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Welcome back, Admin</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', display: 'none' }} className="search-bar-container">
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '0.5rem 1rem 0.5rem 2.5rem',
              borderRadius: '20px',
              outline: 'none',
              width: '250px'
            }}
          />
        </div>

        <button style={{ 
          background: 'var(--bg-secondary)', 
          border: '1px solid var(--border-color)', 
          color: 'var(--text-primary)',
          width: '40px', 
          height: '40px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          cursor: 'pointer',
          position: 'relative',
          transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
        onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
        >
          <Bell size={18} />
          <span style={{
            position: 'absolute',
            top: '8px',
            right: '10px',
            width: '8px',
            height: '8px',
            backgroundColor: 'var(--accent-danger)',
            borderRadius: '50%',
            border: '2px solid var(--bg-secondary)'
          }}></span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.25rem', borderRadius: '24px', border: '1px solid transparent', transition: 'all 0.2s ease' }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <User size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Admin User</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Superadmin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
