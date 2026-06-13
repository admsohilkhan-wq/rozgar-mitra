'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './HeroSection.module.css';
import { Search, MapPin } from 'lucide-react';

export default function HeroSection() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'jobs' | 'rooms'>('jobs');

  return (
    <section className={styles.hero}>
      <div className={styles.backgroundGlow}></div>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            {t('hero.find_next')} <span className={styles.highlight}>{activeTab === 'jobs' ? t('hero.title_jobs') : t('hero.title_rooms')}</span>
          </h1>
          <p className={styles.subtitle}>
            {activeTab === 'jobs' 
              ? t('hero.subtitle_jobs')
              : t('hero.subtitle_rooms')}
          </p>

          <div className={styles.searchBox}>
            <div className={styles.tabs}>
              <button 
                className={`${styles.tab} ${activeTab === 'jobs' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('jobs')}
              >
                {t('hero.tab_jobs')}
              </button>
              <button 
                className={`${styles.tab} ${activeTab === 'rooms' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('rooms')}
              >
                {t('hero.tab_rooms')}
              </button>
            </div>

            <div className={styles.searchForm}>
              <div className={styles.inputGroup}>
                <Search className={styles.icon} size={20} />
                <input 
                  type="text" 
                  placeholder={activeTab === 'jobs' ? t('hero.placeholder_jobs') : t('hero.placeholder_rooms')} 
                  className={styles.input} 
                />
              </div>
              <div className={styles.divider}></div>
              <div className={styles.inputGroup}>
                <MapPin className={styles.icon} size={20} />
                <input 
                  type="text" 
                  placeholder={t('hero.placeholder_location')} 
                  className={styles.input} 
                />
              </div>
              <button className={styles.searchBtn}>{t('hero.search')}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
