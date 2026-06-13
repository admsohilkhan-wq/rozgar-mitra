import styles from './HowItWorks.module.css';
import { UserPlus, Search, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>How Rozgar Mitra Works</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.iconBox}>
              <UserPlus size={32} />
            </div>
            <h3>1. Create an Account</h3>
            <p>Sign up in seconds and complete your profile to get started.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.iconBox}>
              <Search size={32} />
            </div>
            <h3>2. Search & Filter</h3>
            <p>Find your dream job or the perfect room using our smart filters.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.iconBox}>
              <CheckCircle size={32} />
            </div>
            <h3>3. Apply / Contact</h3>
            <p>Apply for jobs with one click or directly contact room owners.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
