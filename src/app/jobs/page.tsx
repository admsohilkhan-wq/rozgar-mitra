'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './jobs.module.css';
import { createClient } from '@/utils/supabase/client';
import { MapPin, Briefcase, IndianRupee, Search, Filter } from 'lucide-react';

export default function JobsPage() {
  const { t } = useTranslation();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');

  useEffect(() => {
    fetchJobs();
  }, [searchTerm, location, jobType]);

  const fetchJobs = async () => {
    setLoading(true);
    const supabase = createClient();
    
    let query = supabase.from('jobs').select('*').eq('status', 'approved').order('created_at', { ascending: false });

    if (searchTerm) {
      query = query.ilike('title', `%${searchTerm}%`);
    }
    if (location) {
      query = query.ilike('location', `%${location}%`);
    }
    if (jobType) {
      query = query.eq('type', jobType);
    }

    const { data, error } = await query;
    
    if (error) {
      console.error('Error fetching jobs:', error);
      // Fallback mock data if table is empty or error
      setJobs([
        { id: 1, title: 'Senior Software Engineer', company: 'TechCorp India', location: 'Bengaluru, KA', type: 'Full-time', salary: '₹15L - ₹25L', created_at: new Date().toISOString() },
        { id: 2, title: 'Marketing Manager', company: 'GrowthHackers', location: 'Mumbai, MH', type: 'Full-time', salary: '₹8L - ₹12L', created_at: new Date().toISOString() },
      ]);
    } else {
      setJobs(data || []);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.container}>
            <h1>{t('jobs.title')}</h1>
            <p>{t('jobs.subtitle')}</p>
          </div>
        </div>

        <div className={`${styles.container} ${styles.content}`}>
          <aside className={styles.sidebar}>
            <div className={styles.filterBox}>
              <h3><Filter size={18} /> {t('jobs.filters')}</h3>
              
              <div className={styles.filterGroup}>
                <label>{t('jobs.keyword')}</label>
                <div className={styles.inputWrapper}>
                  <Search size={16} />
                  <input 
                    type="text" 
                    placeholder="e.g. Designer"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label>{t('jobs.location')}</label>
                <div className={styles.inputWrapper}>
                  <MapPin size={16} />
                  <input 
                    type="text" 
                    placeholder="e.g. Delhi"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label>{t('jobs.type')}</label>
                <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
                  <option value="">{t('jobs.all_types')}</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>
          </aside>

          <section className={styles.results}>
            <div className={styles.resultsHeader}>
              <h2>{t('jobs.jobs_found').replace('{{count}}', jobs.length.toString())}</h2>
            </div>

            {loading ? (
              <div className={styles.loading}>{t('jobs.loading')}</div>
            ) : (
              <div className={styles.jobList}>
                {jobs.map(job => (
                  <div key={job.id} className={styles.jobCard}>
                    <div className={styles.jobMain}>
                      <h3>{job.title}</h3>
                      <p className={styles.company}>{job.company}</p>
                      <div className={styles.tags}>
                        <span className={styles.tag}><MapPin size={14} /> {job.location}</span>
                        <span className={styles.tag}><Briefcase size={14} /> {job.type}</span>
                        <span className={styles.tag}><IndianRupee size={14} /> {job.salary}</span>
                      </div>
                    </div>
                    <div className={styles.jobAction}>
                      <Link href={`/jobs/${job.id}`}>
                        <button className={styles.applyBtn}>{t('jobs.view_details')}</button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
