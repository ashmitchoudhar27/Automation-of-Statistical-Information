import React, { useState, useRef } from 'react';
import { FiUploadCloud, FiBarChart2, FiAward, FiDownload, FiRefreshCw } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';
import './Analyzer.css';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file.');
      return;
    }

    setFile(selectedFile);
    setError('');
    await uploadAndAnalyze(selectedFile);
  };

  const uploadAndAnalyze = async (uploadFile) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('file', uploadFile);

    try {
      // Simulate network delay for dramatic effect if it's too fast locally
      await new Promise(r => setTimeout(r, 800)); 
      
      const res = await api.post('/analyze-results', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResults(res.data.statistics);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to process file. Ensure it has a Name column followed by Subjects.');
      setFile(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Create a fake event object to reuse handleFileChange
      handleFileChange({ target: { files: [e.dataTransfer.files[0]] } });
    }
  };

  const exportReport = () => {
    if (!results) return;

    // Generate a simple CSV string from the results
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Metric,Value\n";
    csvContent += `Total Students,${results.totalStudents}\n`;
    csvContent += `Class Average Total Score,${results.classAverage}\n\n`;
    
    csvContent += "Top Performers\n";
    csvContent += "Rank,Name,Total Score,Average\n";
    results.toppers.forEach((t, i) => {
      csvContent += `${i+1},${t.name},${t.total},${t.average}\n`;
    });

    csvContent += "\nSubject Averages\n";
    csvContent += "Subject,Average Score\n";
    results.subjectPerformance.forEach(s => {
      csvContent += `${s.subject},${s.average}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_statistics_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="analyzer-container">
      <div className="dashboard-header">
        <h1>Student Result Analyzer</h1>
        <p>Upload a CSV file containing student names and subject scores to automatically generate performance statistics.</p>
      </div>

      {error && (
        <div style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', marginBottom: '24px' }}>
          {error}
        </div>
      )}

      {!results && !loading && (
        <div 
          className="upload-zone" 
          onClick={() => fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="upload-zone__icon">
            <FiUploadCloud size={32} />
          </div>
          <h3>Upload Dataset</h3>
          <p>Drag and drop your CSV file here, or click to browse. Format: Name, Math, Science, English...</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".csv" 
            style={{ display: 'none' }} 
          />
        </div>
      )}

      {loading && (
        <div className="upload-zone" style={{ cursor: 'default' }}>
          <div className="upload-zone__icon" style={{ animation: 'pulse 1.5s infinite' }}>
            <FiRefreshCw size={32} className="spin" />
          </div>
          <h3>Processing Data Automatically...</h3>
          <p>Cleaning formatting, calculating totals, and compiling statistics.</p>
        </div>
      )}

      {results && !loading && (
        <div className="results-dashboard">
          <div className="results-header">
            <div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Analysis Complete</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Successfully processed records for <strong>{results.totalStudents}</strong> students.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-secondary" onClick={() => setResults(null)}>
                Analyze New File
              </button>
              <button className="btn btn-primary" onClick={exportReport}>
                <FiDownload /> Export Report
              </button>
            </div>
          </div>

          <div className="results-grid">
            {/* Left Column: Charts */}
            <div className="results-panel">
              <h3><FiBarChart2 /> Subject Performance</h3>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={results.subjectPerformance} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis dataKey="subject" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }} 
                    />
                    <Bar dataKey="average" fill="#4F8EF7" radius={[4, 4, 0, 0]} animationDuration={1000} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mini-stat-grid">
                <div className="mini-stat">
                  <h4>Overall Class Average</h4>
                  <div className="value" style={{ color: '#10B981' }}>{results.classAverage}</div>
                </div>
                <div className="mini-stat">
                  <h4>Total Students</h4>
                  <div className="value">{results.totalStudents}</div>
                </div>
              </div>
            </div>

            {/* Right Column: Leaderboard */}
            <div className="results-panel">
              <h3><FiAward /> Top Performers</h3>
              <div className="toppers-list">
                {results.toppers.map((student, idx) => (
                  <div className="topper-card" key={idx}>
                    <div className="topper-rank">#{idx + 1}</div>
                    <div className="topper-info">
                      <div className="topper-name">{student.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Avg: {student.average}</div>
                    </div>
                    <div className="topper-score">{student.total}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
