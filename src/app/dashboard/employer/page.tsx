'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../dashboard.module.css';
import { createClient } from '@/utils/supabase/client';

export default function EmployerDashboard() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
  const [user, setUser] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    category: '',
    salary: '',
    description: '',
    requirements: ''
  });

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    fetchUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!user) {
      setMessage({ type: 'error', text: 'You must be logged in to post a job.' });
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase
      .from('jobs')
      .insert([
        { 
          ...formData,
          employer_id: user.id
        }
      ]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Job posted successfully!' });
      setFormData({
        title: '', company: '', location: '', type: 'Full-time', category: '', salary: '', description: '', requirements: ''
      });
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Employer Dashboard</h1>
            <p>Post new job openings to reach thousands of active job seekers.</p>
          </div>

          {message && (
            <div className={`${styles.alert} ${styles[message.type]}`}>
              {message.text}
            </div>
          )}

          <div className={styles.card}>
            <h2>Post a New Job</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="title">Job Title</label>
                  <input type="text" id="title" name="title" required value={formData.title} onChange={handleChange} placeholder="e.g. Senior Frontend Developer" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="company">Company Name</label>
                  <input type="text" id="company" name="company" required value={formData.company} onChange={handleChange} placeholder="e.g. TechCorp India" />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="location">Location</label>
                  <input type="text" id="location" name="location" required value={formData.location} onChange={handleChange} placeholder="e.g. Bengaluru, Remote" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="type">Job Type</label>
                  <select id="type" name="type" required value={formData.type} onChange={handleChange}>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="category">Category</label>
                  <input type="text" id="category" name="category" required value={formData.category} onChange={handleChange} placeholder="e.g. Engineering, Sales" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="salary">Salary Range</label>
                  <input type="text" id="salary" name="salary" required value={formData.salary} onChange={handleChange} placeholder="e.g. ₹15L - ₹25L" />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="description">Job Description</label>
                <textarea id="description" name="description" required value={formData.description} onChange={handleChange} placeholder="Describe the role and responsibilities..."></textarea>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="requirements">Requirements / Skills</label>
                <textarea id="requirements" name="requirements" value={formData.requirements} onChange={handleChange} placeholder="List required skills and experience..."></textarea>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading || !user}>
                {loading ? 'Posting...' : 'Publish Job Post'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
