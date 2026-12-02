import SmoothScroll from '@/components/SmoothScroll';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Works from '@/components/Works';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <Contact />
      </main>
      <BottomNav />
    </>
  );
}
