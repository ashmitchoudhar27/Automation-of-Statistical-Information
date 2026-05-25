import React, { createContext, useState, useEffect } from 'react';

export const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [dataSources, setDataSources] = useState([
    { id: 1, name: 'Student LMS API', status: 'connected', type: 'Education' },
    { id: 2, name: 'National Weather Sensor Node', status: 'disconnected', type: 'Meteorology' },
    { id: 3, name: 'Twitter Engagement Webhook', status: 'connected', type: 'Marketing' },
  ]);

  // Initial dummy data for the chart
  const [chartData, setChartData] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      time: new Date(Date.now() - (15 - i) * 3000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      valueA: Math.floor(Math.random() * 50) + 50,
      valueB: Math.floor(Math.random() * 30) + 20,
    }))
  );

  const [stats, setStats] = useState({
    totalCollected: 145020,
    activeSources: 2,
    alertsGenerated: 14,
  });

  // Simulate incoming real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      setChartData((prev) => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          valueA: Math.floor(Math.random() * 50) + 50,
          valueB: Math.floor(Math.random() * 30) + 20,
        });
        return newData;
      });

      setStats((prev) => ({
        ...prev,
        totalCollected: prev.totalCollected + Math.floor(Math.random() * 5) + 1,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleSource = (id) => {
    setDataSources((prev) =>
      prev.map((src) =>
        src.id === id ? { ...src, status: src.status === 'connected' ? 'disconnected' : 'connected' } : src
      )
    );
  };

  return (
    <DashboardContext.Provider value={{ dataSources, chartData, stats, toggleSource }}>
      {children}
    </DashboardContext.Provider>
  );
}
