'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './rooms.module.css';
import { createClient } from '@/utils/supabase/client';
import { MapPin, Filter, Users, Wifi, Wind, IndianRupee } from 'lucide-react';

export default function RoomsPage() {
  const { t } = useTranslation();
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [location, setLocation] = useState('');
  const [roomType, setRoomType] = useState('');
  const [gender, setGender] = useState('');

  useEffect(() => {
    fetchRooms();
  }, [location, roomType, gender]);

  const fetchRooms = async () => {
    setLoading(true);
    const supabase = createClient();
    
    let query = supabase.from('rooms').select('*').eq('status', 'approved').order('created_at', { ascending: false });

    if (location) {
      query = query.ilike('location', `%${location}%`);
    }
    if (roomType) {
      query = query.eq('type', roomType);
    }
    if (gender) {
      query = query.eq('gender_preference', gender);
    }

    const { data, error } = await query;
    
    if (error) {
      console.error('Error fetching rooms:', error);
      // Fallback mock data
      setRooms([
        { id: 1, title: 'Fully Furnished 1BHK', location: 'Koramangala, Bengaluru', price: 15000, type: 'Private Room', gender_preference: 'Any', amenities: ['WiFi', 'AC', 'Food'] },
        { id: 2, title: 'Cozy PG for Boys', location: 'Andheri West, Mumbai', price: 8000, type: 'Twin Sharing', gender_preference: 'Male', amenities: ['WiFi', 'Food'] },
      ]);
    } else {
      setRooms(data || []);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.container}>
            <h1>{t('rooms.title')}</h1>
            <p>{t('rooms.subtitle')}</p>
          </div>
        </div>

        <div className={`${styles.container} ${styles.content}`}>
          <aside className={styles.sidebar}>
            <div className={styles.filterBox}>
              <h3><Filter size={18} /> {t('rooms.filters')}</h3>

              <div className={styles.filterGroup}>
                <label>{t('rooms.location')}</label>
                <div className={styles.inputWrapper}>
                  <MapPin size={16} />
                  <input 
                    type="text" 
                    placeholder="e.g. Koramangala"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label>{t('rooms.type')}</label>
                <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                  <option value="">{t('rooms.all_types')}</option>
                  <option value="Private Room">Private Room</option>
                  <option value="Twin Sharing">Twin Sharing</option>
                  <option value="PG">PG</option>
                </select>
              </div>

              <div className={styles.filterGroup}>
                <label>{t('rooms.gender')}</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="">{t('rooms.any')}</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>
          </aside>

          <section className={styles.results}>
            <div className={styles.resultsHeader}>
              <h2>{t('rooms.rooms_found').replace('{{count}}', rooms.length.toString())}</h2>
            </div>

            {loading ? (
              <div className={styles.loading}>{t('rooms.loading')}</div>
            ) : (
              <div className={styles.grid}>
                {rooms.map(room => (
                  <div key={room.id} className={styles.card}>
                    <div className={styles.imagePlaceholder}>
                      <span className={styles.imageText}>Room Photo</span>
                      <div className={styles.priceTag}>₹{room.price}/mo</div>
                    </div>
                    <div className={styles.cardContent}>
                      <h3 className={styles.roomTitle}>{room.title}</h3>
                      <div className={styles.details}>
                        <div className={styles.detailItem}>
                          <MapPin size={16} />
                          <span>{room.location}</span>
                        </div>
                        <div className={styles.detailItem}>
                          <Users size={16} />
                          <span>{room.type} • {room.gender_preference}</span>
                        </div>
                      </div>
                      <div className={styles.amenities}>
                        {room.amenities && room.amenities.map((amenity: string) => (
                          <span key={amenity} className={styles.amenityBadge}>
                            {amenity === 'WiFi' && <Wifi size={12} />}
                            {amenity === 'AC' && <Wind size={12} />}
                            {amenity}
                          </span>
                        ))}
                      </div>
                      <Link href={`/rooms/${room.id}`} style={{ marginTop: 'auto', width: '100%' }}>
                        <button className={styles.contactBtn} style={{ width: '100%' }}>{t('rooms.view_details')}</button>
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
