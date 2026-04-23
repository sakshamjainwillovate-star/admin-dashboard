import React, { useState, useEffect } from 'react';
import { Users, UserCheck, Calendar, DollarSign, Loader2, Dumbbell, Activity, Flame } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import StatCard from '../components/StatCard';
import MembersTable from '../components/MembersTable';
import AttendanceCard from '../components/AttendanceCard';
import PaymentCard from '../components/PaymentCard';
import LiveClassesCard from '../components/LiveClassesCard';
import { getDashboardData } from '../services/dashboardService';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await getDashboardData();
        setData(result);
        setError(null);
      } catch (err) {
        setError("Failed to fetch dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', width: '100vw', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-primary)' }}>
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', height: '100vh', width: '100vw', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)', color: 'var(--accent-danger)' }}>
        <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Oops! Something went wrong.</h2>
          <p>{error}</p>
          <button className="neon-button" onClick={() => window.location.reload()} style={{ marginTop: '1rem' }}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="main-content">
        <DashboardHeader />
        
        <div className="content-area" style={{ paddingTop: 0 }}>
          {/* Top Metrics Cards */}
          <div className="metrics-grid">
            <div className="delay-100">
              <StatCard 
                title="Total Customers" 
                value={data.totalCustomers || 0} 
                icon={Users} 
                trend={5}
                colorClass="accent-primary"
              />
            </div>
            <div className="delay-200">
              <StatCard 
                title="Active Members" 
                value={data.activeMembers || 0} 
                icon={UserCheck} 
                trend={12}
                colorClass="accent-secondary"
              />
            </div>
            <div className="delay-300">
              <StatCard 
                title="Today's Attendance" 
                value={data.attendanceToday || 0} 
                icon={Activity} 
                trend={-2}
                colorClass="accent-warning"
              />
            </div>
            <div className="delay-100">
              <StatCard 
                title="Total Revenue" 
                value={`$${((data.payments?.paid || 0) + (data.payments?.pending || 0)).toLocaleString()}`} 
                icon={DollarSign} 
                trend={8}
                colorClass="accent-primary"
              />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="main-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="animate-fade-in delay-200">
                <LiveClassesCard classes={data.liveClasses} />
              </div>
              <div className="animate-fade-in delay-300">
                <MembersTable members={data.recentMembers} />
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="animate-fade-in delay-300" style={{ height: '320px' }}>
                <PaymentCard payments={data.payments} />
              </div>
              <div className="animate-fade-in delay-300" style={{ height: '320px' }}>
                <AttendanceCard trends={data.attendanceTrends} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
