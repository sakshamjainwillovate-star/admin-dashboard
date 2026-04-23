import React from 'react';
import { Flame, Users, Clock } from 'lucide-react';
import '../styles/dashboard.css';

const LiveClassesCard = ({ classes }) => {
  return (
    <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Flame className="text-gradient" size={20} /> Today's Classes
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Live and upcoming sessions</p>
        </div>
        <button className="neon-button">Manage</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto' }}>
        {classes && classes.map((cls) => (
          <div key={cls.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '1rem', 
            backgroundColor: 'rgba(255,255,255,0.03)', 
            borderRadius: '16px',
            border: cls.status === 'Live' ? '1px solid var(--accent-danger)' : '1px solid transparent',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
             e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
          }}
          onMouseOut={(e) => {
             e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontWeight: '600', fontSize: '1rem' }}>{cls.name}</span>
                {cls.status === 'Live' && (
                  <span className="badge" style={{ backgroundColor: 'rgba(255, 0, 60, 0.1)', color: 'var(--accent-danger)' }}>LIVE</span>
                )}
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{cls.trainer} • {cls.intensity} Intensity</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: '600' }}>
                <Clock size={14} style={{ color: 'var(--accent-primary)' }} /> {cls.time}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                <Users size={14} /> {cls.capacity}
              </div>
            </div>
          </div>
        ))}
        {(!classes || classes.length === 0) && (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0' }}>
            No classes scheduled for today.
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveClassesCard;
