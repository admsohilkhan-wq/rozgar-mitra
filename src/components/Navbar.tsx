'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n/config';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    setLang(i18n.language === 'hi' ? 'HI' : 'EN');
  }, [i18n.language]);

  const toggleLang = () => {
    const newLang = lang === 'EN' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
    setLang(newLang === 'hi' ? 'HI' : 'EN');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">Rozgar<span>Mitra</span></Link>
        </div>
        <div className={styles.navLinks}>
          <Link href="/jobs" className={styles.navLink}>{t('navbar.jobs')}</Link>
          <Link href="/rooms" className={styles.navLink}>{t('navbar.rooms')}</Link>
        </div>
        <div className={styles.actions}>
          <button className={styles.langToggle} onClick={toggleLang}>
            {lang}
          </button>
          <Link href="/login" className={styles.loginBtn}>{t('navbar.login')}</Link>
        </div>
      </div>
    </nav>
  );
}
