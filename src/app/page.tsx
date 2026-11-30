import { Hero } from '@/components/hero';
import { About, Experience, SelectedWork, Services, WorkWithMe } from '@/components/home-sections';

// Next.js requires pages to be default exports.
export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <About />
      <Services />
      <WorkWithMe />
    </>
  );
}
