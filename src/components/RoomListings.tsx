import styles from './RoomListings.module.css';
import { MapPin, Users, Wifi, Wind } from 'lucide-react';

export default function RoomListings() {
  const rooms = [
    { id: 1, title: 'Fully Furnished 1BHK', location: 'Koramangala, Bengaluru', price: '₹15,000/mo', type: 'Private Room', gender: 'Any', amenities: ['WiFi', 'AC', 'Food'] },
    { id: 2, title: 'Cozy PG for Boys', location: 'Andheri West, Mumbai', price: '₹8,000/mo', type: 'Twin Sharing', gender: 'Male', amenities: ['WiFi', 'Food'] },
    { id: 3, title: 'Girls Premium Hostel', location: 'South Ex, Delhi', price: '₹12,000/mo', type: 'Single Room', gender: 'Female', amenities: ['AC', 'Food'] },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Latest Room & PG Listings</h2>
          <a href="/rooms" className={styles.viewAll}>View all rooms &rarr;</a>
        </div>
        <div className={styles.grid}>
          {rooms.map(room => (
            <div key={room.id} className={styles.card}>
              <div className={styles.imagePlaceholder}>
                 <span className={styles.imageText}>Room Photo</span>
                 <div className={styles.priceTag}>{room.price}</div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.roomTitle}>{room.title}</h3>
                </div>
                <div className={styles.details}>
                  <div className={styles.detailItem}>
                    <MapPin size={16} />
                    <span>{room.location}</span>
                  </div>
                  <div className={styles.detailItem}>
                    <Users size={16} />
                    <span>{room.type} • {room.gender}</span>
                  </div>
                </div>
                <div className={styles.amenities}>
                  {room.amenities.map(amenity => (
                    <span key={amenity} className={styles.amenityBadge}>
                      {amenity === 'WiFi' && <Wifi size={12} />}
                      {amenity === 'AC' && <Wind size={12} />}
                      {amenity}
                    </span>
                  ))}
                </div>
                <div className={styles.actions}>
                  <button className={styles.contactBtn}>Contact Owner</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
