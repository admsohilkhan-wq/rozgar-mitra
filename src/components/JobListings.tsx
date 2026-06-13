import styles from './JobListings.module.css';
import { MapPin, Briefcase, IndianRupee } from 'lucide-react';

export default function JobListings() {
  const jobs = [
    { id: 1, title: 'Senior Software Engineer', company: 'TechCorp India', location: 'Bengaluru, KA', type: 'Full-time', salary: '₹15L - ₹25L', posted: '2 days ago' },
    { id: 2, title: 'Marketing Manager', company: 'GrowthHackers', location: 'Mumbai, MH', type: 'Full-time', salary: '₹8L - ₹12L', posted: '4 days ago' },
    { id: 3, title: 'Data Entry Operator', company: 'QuickData Services', location: 'Delhi, DL', type: 'Part-time', salary: '₹2L - ₹3L', posted: '1 week ago' },
    { id: 4, title: 'Sales Executive', company: 'RetailPro', location: 'Remote', type: 'Contract', salary: '₹4L - ₹6L', posted: 'Just now' },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Latest Job Opportunities</h2>
          <a href="/jobs" className={styles.viewAll}>View all jobs &rarr;</a>
        </div>
        <div className={styles.grid}>
          {jobs.map(job => (
            <div key={job.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.jobTitle}>{job.title}</h3>
                <span className={styles.badge}>{job.type}</span>
              </div>
              <p className={styles.company}>{job.company}</p>
              <div className={styles.details}>
                <div className={styles.detailItem}>
                  <MapPin size={16} />
                  <span>{job.location}</span>
                </div>
                <div className={styles.detailItem}>
                  <IndianRupee size={16} />
                  <span>{job.salary}</span>
                </div>
                <div className={styles.detailItem}>
                  <Briefcase size={16} />
                  <span>{job.posted}</span>
                </div>
              </div>
              <button className={styles.applyBtn}>Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
