import Hero from '@/components/site/Hero';
import About from '@/components/site/About';
import Work from '@/components/site/Work';
import Experiments from '@/components/site/Experiments';
import Contact from '@/components/site/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Experiments />
      <Contact />
    </main>
  );
}
