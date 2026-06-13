import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import JobListings from '@/components/JobListings';
import RoomListings from '@/components/RoomListings';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <JobListings />
        <RoomListings />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
