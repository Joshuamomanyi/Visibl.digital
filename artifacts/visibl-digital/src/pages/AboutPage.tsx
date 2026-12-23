import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { About } from '@/components/About';
import { SEO } from '@/components/SEO';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Visibl Digital | Texas Roofing Marketing Support"
        description="Learn how Visibl Digital supports roofing and home-service businesses with local SEO, reviews and social media across Texas."
        path="/about"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28">
        <About />
      </main>
      <Footer />
    </>
  );
}
