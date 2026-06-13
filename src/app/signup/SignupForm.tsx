'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import styles from '../login/login.module.css';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('job_seeker');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: role,
        }
      }
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess('Registration successful! Please check your email to verify your account.');
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className={styles.form}>
        <div style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
          {success}
        </div>
        <div className={styles.redirect}>
          <a href="/login">Go to Login</a>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSignup}>
      {error && <div className={styles.error}>{error}</div>}
      
      <div className={styles.inputGroup}>
        <label>I am a...</label>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }}
        >
          <option value="job_seeker">Job Seeker</option>
          <option value="employer">Employer</option>
          <option value="room_seeker">Room Seeker</option>
          <option value="room_owner">Room Owner / Landlord</option>
        </select>
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="email">Email</label>
        <input 
          id="email" 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
          placeholder="your@email.com"
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="password">Password</label>
        <input 
          id="password" 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
          placeholder="••••••••"
        />
      </div>

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? 'Creating account...' : 'Sign Up'}
      </button>

      <div className={styles.redirect}>
        Already have an account? <a href="/login">Login</a>
      </div>
    </form>
  );
}
