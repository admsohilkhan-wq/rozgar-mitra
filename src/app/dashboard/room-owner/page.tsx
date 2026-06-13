'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../dashboard.module.css';
import { createClient } from '@/utils/supabase/client';

export default function RoomOwnerDashboard() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
  const [user, setUser] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: 'Private Room',
    gender_preference: 'Any',
    amenities: '',
    description: ''
  });

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    fetchUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!user) {
      setMessage({ type: 'error', text: 'You must be logged in to post a listing.' });
      setLoading(false);
      return;
    }

    // Convert comma-separated amenities to array
    const amenitiesArray = formData.amenities.split(',').map(item => item.trim()).filter(Boolean);

    const supabase = createClient();
    const { error } = await supabase
      .from('rooms')
      .insert([
        { 
          title: formData.title,
          location: formData.location,
          price: parseFloat(formData.price),
          type: formData.type,
          gender_preference: formData.gender_preference,
          description: formData.description,
          amenities: amenitiesArray,
          owner_id: user.id
        }
      ]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Room listing posted successfully!' });
      setFormData({
        title: '', location: '', price: '', type: 'Private Room', gender_preference: 'Any', amenities: '', description: ''
      });
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Room Owner Dashboard</h1>
            <p>List your property and connect with verified tenants.</p>
          </div>

          {message && (
            <div className={`${styles.alert} ${styles[message.type]}`}>
              {message.text}
            </div>
          )}

          <div className={styles.card}>
            <h2>Post a New Room or PG</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="title">Listing Title</label>
                  <input type="text" id="title" name="title" required value={formData.title} onChange={handleChange} placeholder="e.g. Fully Furnished 1BHK in Koramangala" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="price">Monthly Rent (₹)</label>
                  <input type="number" id="price" name="price" required value={formData.price} onChange={handleChange} placeholder="e.g. 15000" />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="location">Full Location/Address</label>
                  <input type="text" id="location" name="location" required value={formData.location} onChange={handleChange} placeholder="e.g. Sector 14, Gurugram" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="type">Room Type</label>
                  <select id="type" name="type" required value={formData.type} onChange={handleChange}>
                    <option value="Private Room">Private Room</option>
                    <option value="Twin Sharing">Twin Sharing</option>
                    <option value="Triple Sharing">Triple Sharing</option>
                    <option value="PG">PG</option>
                    <option value="Entire Apartment">Entire Apartment</option>
                  </select>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="gender_preference">Gender Preference</label>
                  <select id="gender_preference" name="gender_preference" required value={formData.gender_preference} onChange={handleChange}>
                    <option value="Any">Any</option>
                    <option value="Male">Male only</option>
                    <option value="Female">Female only</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="amenities">Amenities (comma separated)</label>
                  <input type="text" id="amenities" name="amenities" value={formData.amenities} onChange={handleChange} placeholder="e.g. WiFi, AC, Food included, Washing Machine" />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="description">Property Description</label>
                <textarea id="description" name="description" required value={formData.description} onChange={handleChange} placeholder="Describe the room, building, neighborhood, rules..."></textarea>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading || !user}>
                {loading ? 'Posting...' : 'Publish Room Listing'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
