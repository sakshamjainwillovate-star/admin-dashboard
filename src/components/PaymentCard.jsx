import React from 'react';
import { DollarSign, AlertCircle } from 'lucide-react';
import '../styles/dashboard.css';

const PaymentCard = ({ payments }) => {
  const total = (payments?.paid || 0) + (payments?.pending || 0);
  const paidPercentage = total > 0 ? ((payments?.paid || 0) / total) * 100 : 0;
  
  return (
    <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Payment Summary</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Current month overview</p>
      </div>

      {!payments ? (
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
          No payment data available.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1, justifyContent: 'center' }}>
          
          {/* Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Collection Rate</span>
              <span style={{ fontWeight: '600' }}>{paidPercentage.toFixed(0)}%</span>
            </div>
            <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
              <div 
                className="animate-fade-in"
                style={{ 
                  height: '100%', 
                  width: `${paidPercentage}%`, 
                  backgroundColor: 'var(--accent-success)',
                  transition: 'width 1s ease-out'
                }} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
              <div style={{ padding: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', borderRadius: '8px' }}>
                <DollarSign size={20} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Collected</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>${payments.paid.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
              <div style={{ padding: '0.5rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-warning)', borderRadius: '8px' }}>
                <AlertCircle size={20} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pending</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>${payments.pending.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentCard;
