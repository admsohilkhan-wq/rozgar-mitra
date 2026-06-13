'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../../details.module.css';
import { createClient } from '@/utils/supabase/client';
import { MapPin, Users, IndianRupee, Clock, Wifi, Wind } from 'lucide-react';
import Link from 'next/link';

export default function RoomDetailsPage({ params }: { params: { id: string } }) {
  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('id', params.id)
        .single();
      
      if (data) {
        setRoom(data);
      }
      setLoading(false);
    };
    fetchRoom();
  }, [params.id]);

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Loading room details...</div>;
  if (!room) return <div style={{ padding: '5rem', textAlign: 'center' }}>Room not found.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <Link href="/rooms" className={styles.backLink}>&larr; Back to all rooms</Link>
          
          <div className={styles.card}>
            <div className={styles.header}>
              <h1 className={styles.title}>{room.title}</h1>
              
              <div className={styles.metaGrid}>
                <div className={styles.metaItem}>
                  <MapPin size={20} />
                  <span>{room.location}</span>
                </div>
                <div className={styles.metaItem}>
                  <Users size={20} />
                  <span>{room.type} • {room.gender_preference}</span>
                </div>
                <div className={styles.metaItem}>
                  <IndianRupee size={20} />
                  <span style={{ fontWeight: 'bold' }}>{room.price} / month</span>
                </div>
                <div className={styles.metaItem}>
                  <Clock size={20} />
                  <span>Posted on {new Date(room.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {room.amenities && room.amenities.length > 0 && (
              <div className={styles.section}>
                <h2>Amenities Included</h2>
                <div className={styles.amenities}>
                  {room.amenities.map((amenity: string) => (
                    <span key={amenity} className={styles.amenityBadge}>
                      {amenity === 'WiFi' && <Wifi size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }} />}
                      {amenity === 'AC' && <Wind size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }} />}
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.section}>
              <h2>Property Description</h2>
              <p>{room.description}</p>
            </div>

            <div className={styles.actionBox}>
              <button className={styles.contactBtn}>Contact Owner</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
