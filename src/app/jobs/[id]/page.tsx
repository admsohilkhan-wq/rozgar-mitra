'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../../details.module.css';
import { createClient } from '@/utils/supabase/client';
import { MapPin, Briefcase, IndianRupee, Clock } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', params.id)
        .single();
      
      if (data) {
        setJob(data);
      }
      setLoading(false);
    };
    fetchJob();
  }, [params.id]);

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Loading job details...</div>;
  if (!job) return <div style={{ padding: '5rem', textAlign: 'center' }}>Job not found.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <Link href="/jobs" className={styles.backLink}>&larr; Back to all jobs</Link>
          
          <div className={styles.card}>
            <div className={styles.header}>
              <h1 className={styles.title}>{job.title}</h1>
              <div className={styles.subtitle}>{job.company}</div>
              
              <div className={styles.metaGrid}>
                <div className={styles.metaItem}>
                  <MapPin size={20} />
                  <span>{job.location}</span>
                </div>
                <div className={styles.metaItem}>
                  <Briefcase size={20} />
                  <span>{job.type}</span>
                </div>
                <div className={styles.metaItem}>
                  <IndianRupee size={20} />
                  <span>{job.salary}</span>
                </div>
                <div className={styles.metaItem}>
                  <Clock size={20} />
                  <span>Posted on {new Date(job.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h2>Job Description</h2>
              <p>{job.description}</p>
            </div>

            {job.requirements && (
              <div className={styles.section}>
                <h2>Requirements & Skills</h2>
                <p>{job.requirements}</p>
              </div>
            )}

            <div className={styles.actionBox}>
              <button className={styles.applyBtn}>Apply for this position</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
