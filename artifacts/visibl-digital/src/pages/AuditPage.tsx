import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { OnlinePresenceScan } from '@/components/OnlinePresenceScan';
import { SEO } from '@/components/SEO';

export default function AuditPage() {
  return (
    <>
      <SEO
        title="Free Digital Audit for Texas Roofing Companies | Visibl Digital"
        description="Request a free digital audit of your Google profile, reviews, website, social presence and local rankings."
        path="/audit"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28">
        <OnlinePresenceScan />
      </main>
      <Footer />
    </>
  );
}
