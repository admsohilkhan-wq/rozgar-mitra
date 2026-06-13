import SignupForm from './SignupForm';
import styles from '../login/login.module.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SignupPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Create Account</h1>
            <p>Join Rozgar Mitra today.</p>
          </div>
          <SignupForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
