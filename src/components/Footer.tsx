'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h2>Rozgar<span>Mitra</span></h2>
          <p>{t('footer.description')}</p>
        </div>
        <div className={styles.links}>
          <h3>{t('footer.links')}</h3>
          <ul>
            <li><Link href="/jobs">{t('navbar.jobs')}</Link></li>
            <li><Link href="/rooms">{t('navbar.rooms')}</Link></li>
            <li><Link href="/login">{t('navbar.login')}</Link></li>
          </ul>
        </div>
        <div className={styles.contact}>
          <h3>{t('footer.contact')}</h3>
          <p>Email: support@rozgarmitra.in</p>
          <p>Phone: +91 1800-123-456</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Rozgar Mitra. All rights reserved.</p>
      </div>
    </footer>
  );
}
