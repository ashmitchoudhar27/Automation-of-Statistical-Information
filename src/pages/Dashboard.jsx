import React, { useState, useContext } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { FiActivity, FiDatabase, FiGrid, FiLogOut, FiPieChart } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AuthContext } from '../context/AuthContext';
import { DashboardProvider, DashboardContext } from '../context/DashboardContext';
import Analyzer from './Analyzer';
import './Dashboard.css';

// --- Sub-Views ---

function OverviewView() {
  const { chartData, stats } = useContext(DashboardContext);

  return (
    <div>
      <div className="dashboard-header">
        <h1>Overview</h1>
        <p>Real-time insights and automated statistics.</p>
      </div>

      <div className="overview-stats">
        <div className="overview-stat-card">
          <h3>Total Data Points Collected</h3>
          <div className="value" style={{ color: '#4F8EF7' }}>{stats.totalCollected.toLocaleString()}</div>
        </div>
        <div className="overview-stat-card">
          <h3>Active Connections</h3>
          <div className="value" style={{ color: '#10B981' }}>{stats.activeSources}</div>
        </div>
        <div className="overview-stat-card">
          <h3>Reports Generated</h3>
          <div className="value" style={{ color: '#9F6FFF' }}>{stats.alertsGenerated}</div>
        </div>
      </div>

      <div className="overview-chart-card">
        <h3>
          <span className="live-indicator" /> Live Incoming Data Stream
        </h3>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151' }} />
              <Line type="monotone" dataKey="valueA" stroke="#4F8EF7" strokeWidth={3} dot={false} animationDuration={500} />
              <Line type="monotone" dataKey="valueB" stroke="#10B981" strokeWidth={3} dot={false} animationDuration={500} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function DataSourcesView() {
  const { dataSources, toggleSource } = useContext(DashboardContext);

  return (
    <div>
      <div className="dashboard-header">
        <h1>Data Sources</h1>
        <p>Connect and manage where your data is collected from.</p>
      </div>

      <div className="data-sources-grid">
        {dataSources.map(src => (
          <div className="source-card" key={src.id}>
            <div className="source-card__header">
              <span className="source-card__title">{src.name}</span>
              <span className="source-card__type">{src.type}</span>
            </div>
            <div className={`source-card__status ${src.status}`}>
              <div className="status-dot" />
              {src.status === 'connected' ? 'Connected & Syncing' : 'Disconnected'}
            </div>
            <button 
              className={`btn ${src.status === 'connected' ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleSource(src.id)}
            >
              {src.status === 'connected' ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DataGridView() {
  const { chartData } = useContext(DashboardContext);

  // We'll use the chartData to simulate an organized data table
  const tableData = [...chartData].reverse().slice(0, 8);

  return (
    <div>
      <div className="dashboard-header">
        <h1>Organized Data</h1>
        <p>Your incoming raw data, automatically cleaned and categorized.</p>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Source Type</th>
              <th>Metric A</th>
              <th>Metric B</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, i) => (
              <tr key={i}>
                <td>{row.time}</td>
                <td>{i % 2 === 0 ? 'API Webhook' : 'LMS System'}</td>
                <td>{row.valueA}</td>
                <td>{row.valueB}</td>
                <td style={{ color: '#10B981' }}>Organized</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- Main Layout ---

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { path: '/dashboard', label: 'Overview', icon: <FiActivity /> },
    { path: '/dashboard/analyzer', label: 'Result Analyzer', icon: <FiPieChart /> },
    { path: '/dashboard/sources', label: 'Data Sources', icon: <FiDatabase /> },
    { path: '/dashboard/grid', label: 'Organized Data', icon: <FiGrid /> },
  ];

  return (
    <DashboardProvider>
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="dashboard-sidebar__logo">
            Stat<strong>Flow</strong>
          </div>
          <nav className="dashboard-sidebar__nav">
            {navItems.map(item => (
              <button
                key={item.path}
                className={`dashboard-sidebar__link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          <div className="dashboard-sidebar__footer">
            <div className="dashboard-sidebar__user">
              <div className="dashboard-sidebar__avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Admin</div>
              </div>
            </div>
            <button className="btn btn-secondary" onClick={handleLogout}>
              <FiLogOut /> Log Out
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-main">
          <Routes>
            <Route path="/" element={<OverviewView />} />
            <Route path="/analyzer" element={<Analyzer />} />
            <Route path="/sources" element={<DataSourcesView />} />
            <Route path="/grid" element={<DataGridView />} />
          </Routes>
        </main>
      </div>
    </DashboardProvider>
  );
}
