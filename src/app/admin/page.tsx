'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './admin.module.css';
import { createClient } from '@/utils/supabase/client';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('jobs');
  const [jobs, setJobs] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    const supabase = createClient();
    
    if (activeTab === 'jobs') {
      const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
      setJobs(data || []);
    } else if (activeTab === 'rooms') {
      const { data } = await supabase.from('rooms').select('*').order('created_at', { ascending: false });
      setRooms(data || []);
    } else if (activeTab === 'users') {
      // In a real scenario with a service key, we'd fetch from auth.users
      // For this demo, we fetch from the public job_seeker_profiles as a placeholder for user management
      const { data } = await supabase.from('job_seeker_profiles').select('*').order('created_at', { ascending: false });
      setUsers(data || []);
    }
    
    setLoading(false);
  };

  const updateStatus = async (table: 'jobs' | 'rooms', id: number, newStatus: string) => {
    const supabase = createClient();
    const { error } = await supabase
      .from(table)
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) {
      // Refresh the data locally
      if (table === 'jobs') {
        setJobs(jobs.map(job => job.id === id ? { ...job, status: newStatus } : job));
      } else {
        setRooms(rooms.map(room => room.id === id ? { ...room, status: newStatus } : room));
      }
    } else {
      alert('Error updating status: ' + error.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Admin Control Panel</h1>
            <p>Manage users, jobs, and room listings across the platform.</p>
          </div>

          <div className={styles.tabs}>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'jobs' ? styles.active : ''}`}
              onClick={() => setActiveTab('jobs')}
            >
              Job Listings
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'rooms' ? styles.active : ''}`}
              onClick={() => setActiveTab('rooms')}
            >
              Room Listings
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'users' ? styles.active : ''}`}
              onClick={() => setActiveTab('users')}
            >
              User Management
            </button>
          </div>

          {loading ? (
            <div className={styles.emptyState}>Loading data...</div>
          ) : (
            <div className={styles.card}>
              {activeTab === 'jobs' && (
                jobs.length === 0 ? <div className={styles.emptyState}>No jobs found.</div> : (
                  <div className={styles.tableContainer}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>Job Title</th>
                          <th>Company</th>
                          <th>Date Posted</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobs.map(job => (
                          <tr key={job.id}>
                            <td>{job.title}</td>
                            <td>{job.company}</td>
                            <td>{new Date(job.created_at).toLocaleDateString()}</td>
                            <td><span className={`${styles.statusBadge} ${styles[job.status || 'pending']}`}>{job.status || 'pending'}</span></td>
                            <td>
                              <div className={styles.actionCell}>
                                <button className={styles.approveBtn} onClick={() => updateStatus('jobs', job.id, 'approved')}>Approve</button>
                                <button className={styles.rejectBtn} onClick={() => updateStatus('jobs', job.id, 'rejected')}>Reject</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}

              {activeTab === 'rooms' && (
                rooms.length === 0 ? <div className={styles.emptyState}>No rooms found.</div> : (
                  <div className={styles.tableContainer}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Location</th>
                          <th>Rent</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rooms.map(room => (
                          <tr key={room.id}>
                            <td>{room.title}</td>
                            <td>{room.location}</td>
                            <td>₹{room.price}</td>
                            <td><span className={`${styles.statusBadge} ${styles[room.status || 'pending']}`}>{room.status || 'pending'}</span></td>
                            <td>
                              <div className={styles.actionCell}>
                                <button className={styles.approveBtn} onClick={() => updateStatus('rooms', room.id, 'approved')}>Approve</button>
                                <button className={styles.rejectBtn} onClick={() => updateStatus('rooms', room.id, 'rejected')}>Reject</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}

              {activeTab === 'users' && (
                users.length === 0 ? <div className={styles.emptyState}>No user profiles found.</div> : (
                  <div className={styles.tableContainer}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>User ID</th>
                          <th>Full Name</th>
                          <th>Role</th>
                          <th>Joined Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map(user => (
                          <tr key={user.id}>
                            <td>{user.id.substring(0, 8)}...</td>
                            <td>{user.full_name}</td>
                            <td>Job Seeker</td>
                            <td>{new Date(user.created_at).toLocaleDateString()}</td>
                            <td>
                              <button className={styles.rejectBtn} onClick={() => alert('Suspend user feature coming soon.')}>Suspend</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}
            </div>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}
