import LoginForm from './LoginForm';
import styles from './login.module.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LoginPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Welcome Back</h1>
            <p>Login to manage your jobs or find your next room.</p>
          </div>
          <LoginForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
