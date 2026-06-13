'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../dashboard.module.css';
import { createClient } from '@/utils/supabase/client';

export default function JobSeekerDashboard() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
  const [user, setUser] = useState<any>(null);

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    skills: '',
    experience: '',
    education: ''
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        setUser(session.user);
        const { data } = await supabase
          .from('job_seeker_profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
          
        if (data) {
          setFormData({
            full_name: data.full_name || '',
            phone: data.phone || '',
            skills: data.skills ? data.skills.join(', ') : '',
            experience: data.experience || '',
            education: data.education || ''
          });
          setResumeUrl(data.resume_url || null);
        }
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!user) {
      setMessage({ type: 'error', text: 'You must be logged in to update your profile.' });
      setLoading(false);
      return;
    }

    const supabase = createClient();
    let uploadedResumeUrl = resumeUrl;

    if (resumeFile) {
      const fileExt = resumeFile.name.split('.').pop();
      const filePath = `${user.id}-${Math.random()}.${fileExt}`;
      
      const { error: uploadError, data } = await supabase.storage
        .from('resumes')
        .upload(filePath, resumeFile, { upsert: true });

      if (uploadError) {
        setMessage({ type: 'error', text: 'Error uploading resume: ' + uploadError.message });
        setLoading(false);
        return;
      }
      
      const { data: { publicUrl } } = supabase.storage.from('resumes').getPublicUrl(filePath);
      uploadedResumeUrl = publicUrl;
      setResumeUrl(publicUrl);
    }

    const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(Boolean);

    const { error } = await supabase
      .from('job_seeker_profiles')
      .upsert({ 
        id: user.id,
        full_name: formData.full_name,
        phone: formData.phone,
        skills: skillsArray,
        experience: formData.experience,
        education: formData.education,
        resume_url: uploadedResumeUrl,
        updated_at: new Date().toISOString()
      });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Job Seeker Profile</h1>
            <p>Update your details and upload your resume to apply for jobs.</p>
          </div>

          {message && (
            <div className={`${styles.alert} ${styles[message.type]}`}>
              {message.text}
            </div>
          )}

          <div className={styles.card}>
            <h2>Personal Information & Resume</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="full_name">Full Name</label>
                  <input type="text" id="full_name" name="full_name" required value={formData.full_name} onChange={handleChange} placeholder="e.g. John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="e.g. +91 9876543210" />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="skills">Skills (comma separated)</label>
                <input type="text" id="skills" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Node.js, Next.js" />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="experience">Experience Summary</label>
                <textarea id="experience" name="experience" value={formData.experience} onChange={handleChange} placeholder="Briefly describe your work experience..."></textarea>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="education">Education</label>
                <textarea id="education" name="education" value={formData.education} onChange={handleChange} placeholder="List your degrees and institutions..."></textarea>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="resume">Upload Resume (PDF)</label>
                <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ background: 'none', border: 'none', padding: '0.5rem 0' }} />
                {resumeUrl && <p style={{ fontSize: '0.85rem', color: 'var(--primary-green)' }}>Current Resume: <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>View File</a></p>}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading || !user}>
                {loading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
