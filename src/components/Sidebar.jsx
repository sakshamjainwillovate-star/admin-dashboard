import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Contact, 
  Dumbbell, 
  CalendarDays, 
  CreditCard, 
  Activity, 
  LogOut,
  Flame,
  Timer
} from 'lucide-react';
import '../styles/dashboard.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Members', icon: Users, active: false },
    { name: 'Trainers', icon: Contact, active: false },
    { name: 'Exercises', icon: Dumbbell, active: false },
    { name: 'Live Classes', icon: Flame, active: false },
    { name: 'Equipments', icon: Timer, active: false },
    { name: 'Attendance', icon: CalendarDays, active: false },
    { name: 'Payments', icon: CreditCard, active: false },
  ];

  return (
    <aside className="sidebar glass" style={{
      position: 'fixed',
      top: '1rem',
      left: '1rem',
      bottom: '1rem',
      width: 'var(--sidebar-width)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      zIndex: 100,
      border: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem 2rem 0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--accent-primary)', padding: '0.5rem', borderRadius: '12px', color: 'var(--bg-primary)', boxShadow: 'var(--shadow-glow)' }}>
          <Activity size={24} strokeWidth={2.5} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.025em', color: 'white' }}>
          Dashboard
        </h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
        {navItems.map((item, index) => (
          <a
            key={item.name}
            href="#"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: item.active ? 'var(--bg-primary)' : 'var(--text-secondary)',
              backgroundColor: item.active ? 'var(--accent-primary)' : 'transparent',
              transition: 'all 0.3s ease',
              fontWeight: item.active ? '700' : '500',
              boxShadow: item.active ? 'var(--shadow-glow)' : 'none',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              if(!item.active) {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
              }
            }}
            onMouseOut={(e) => {
              if(!item.active) {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} style={{ color: item.active ? 'var(--bg-primary)' : (item.name === 'Exercises' ? 'var(--accent-primary)' : 'currentColor') }} />
            {item.name}
            {item.name === 'Live Classes' && (
              <span style={{ marginLeft: 'auto', width: '8px', height: '8px', backgroundColor: 'var(--accent-danger)', borderRadius: '50%', boxShadow: '0 0 10px var(--accent-danger)' }}></span>
            )}
          </a>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <a
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            textDecoration: 'none',
            color: 'var(--text-secondary)',
            transition: 'all 0.2s ease',
            fontWeight: '600'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.color = 'var(--accent-danger)';
            e.currentTarget.style.backgroundColor = 'rgba(255, 0, 60, 0.1)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <LogOut size={20} />
          Sign Out
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
