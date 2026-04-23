import React from 'react';
import '../styles/dashboard.css';

const AttendanceCard = ({ trends }) => {
  const maxCount = trends ? Math.max(...trends.map(t => t.count)) : 0;

  return (
    <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Attendance Overview</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Weekly attendance trends</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flex: 1, gap: '0.5rem', height: '150px' }}>
        {trends && trends.map((trend, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
            <div style={{ 
              width: '100%', 
              height: '100%', 
              display: 'flex', 
              alignItems: 'flex-end',
              position: 'relative',
              borderRadius: '6px',
              backgroundColor: 'var(--bg-secondary)',
              overflow: 'hidden'
            }}>
              <div 
                className="animate-fade-in"
                style={{ 
                  width: '100%', 
                  height: `${(trend.count / maxCount) * 100}%`, 
                  background: 'linear-gradient(to top, var(--accent-secondary), var(--accent-primary))',
                  borderRadius: '6px',
                  transition: 'height 1s ease-out',
                  animationDelay: `${index * 0.1}s`
                }} 
              />
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{trend.day}</span>
          </div>
        ))}
        {(!trends || trends.length === 0) && (
          <div style={{ width: '100%', textAlign: 'center', color: 'var(--text-secondary)', alignSelf: 'center' }}>
            No attendance data available.
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceCard;
