import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiLoader, FiCheck } from 'react-icons/fi';
import api from '../api/axios';
import './DemoModal.css';

export default function DemoModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/demo-request', formData);
      setSuccess(true);
    } catch (err) {
      if (err.response && err.response.data.errors) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        setError(firstError);
      } else {
        setError('Something went wrong. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div
          className="demo-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="auth-modal__close" onClick={onClose}>
            <FiX size={20} />
          </button>

          {success ? (
            <div className="demo-modal__success">
              <div className="demo-modal__success-icon">
                <FiCheck size={32} />
              </div>
              <h2>Request Received!</h2>
              <p>Our product team will reach out to <strong>{formData.email}</strong> within 24 hours to schedule your personalized demo.</p>
              <button className="btn btn-secondary demo-modal__close-btn" onClick={onClose}>
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="demo-modal__header">
                <h2>Schedule a Demo</h2>
                <p>See how StatFlow can automate data collection and organization for your specific use case.</p>
              </div>

              <form className="demo-modal__form" onSubmit={handleSubmit}>
                {error && <div className="auth-modal__error">{error}</div>}

                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="input-group">
                  <label>Work Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="input-group">
                  <label>Company / Organization</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} />
                </div>

                <div className="input-group">
                  <label>How can we help? (Optional)</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your data sources and goals..." />
                </div>

                <button type="submit" className="btn btn-primary auth-modal__submit" disabled={loading}>
                  {loading ? <FiLoader className="spin" /> : 'Request Demo'}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
