import React from 'react';
import '../styles/dashboard.css';

const StatCard = ({ title, value, icon: Icon, trend, colorClass = "accent-primary" }) => {
  return (
    <div className="glass stat-card animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{title}</h3>
        <div style={{ padding: '0.5rem', borderRadius: '8px', backgroundColor: `var(--bg-secondary)`, color: `var(--${colorClass})` }}>
          {Icon && <Icon size={20} />}
        </div>
      </div>
      
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>{value}</h2>
        {trend && (
          <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: trend > 0 ? 'var(--accent-success)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {trend > 0 ? '↑' : ''} {Math.abs(trend)}% from last month
          </p>
        )}
      </div>
      
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute',
        bottom: '-20px',
        right: '-20px',
        width: '100px',
        height: '100px',
        background: `var(--${colorClass})`,
        filter: 'blur(50px)',
        opacity: 0.1,
        borderRadius: '50%'
      }} />
    </div>
  );
};

export default StatCard;
