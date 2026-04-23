import React from 'react';
import '../styles/dashboard.css';

const MembersTable = ({ members }) => {
  return (
    <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Recent Members</h3>
        <button style={{ 
          background: 'transparent', 
          border: 'none', 
          color: 'var(--accent-primary)', 
          cursor: 'pointer', 
          fontSize: '0.875rem',
          fontWeight: '500'
        }}>View All</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.875rem' }}>Name</th>
              <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.875rem' }}>Plan</th>
              <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.875rem' }}>Join Date</th>
              <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.875rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {members && members.map((member) => (
              <tr key={member.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background-color 0.2s ease' }} 
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '1rem 0.5rem', fontWeight: '500' }}>{member.name}</td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '20px', 
                    fontSize: '0.75rem', 
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)'
                  }}>
                    {member.plan}
                  </span>
                </td>
                <td style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)' }}>{member.joinDate}</td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <span style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    fontSize: '0.875rem',
                    color: member.status === 'Active' ? 'var(--accent-success)' : 'var(--text-secondary)'
                  }}>
                    <span style={{ 
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%', 
                      backgroundColor: member.status === 'Active' ? 'var(--accent-success)' : 'var(--text-secondary)'
                    }}></span>
                    {member.status}
                  </span>
                </td>
              </tr>
            ))}
            {(!members || members.length === 0) && (
              <tr>
                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No recent members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MembersTable;
