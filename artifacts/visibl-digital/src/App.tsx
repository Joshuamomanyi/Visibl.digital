import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import Home from '@/pages/Home';
import ServicesPage from '@/pages/ServicesPage';
import BlogPage from '@/pages/BlogPage';
import AboutPage from '@/pages/AboutPage';
import AuditPage from '@/pages/AuditPage';
import RoofingPage from '@/pages/RoofingPage';
import { StickyCall } from '@/components/StickyCall';
import IndustriesPage from '@/pages/IndustriesPage';
import ContactPage from '@/pages/ContactPage';
import ClinicsPage from '@/pages/ClinicsPage';
import TexasPage from '@/pages/TexasPage';
import {
  LocalSeoPage,
  ReviewManagementPage,
  SocialMediaManagementPage,
} from '@/pages/ServiceDetailPage';
import ProductsServicesPage from '@/pages/ProductsServicesPage';

const queryClient = new QueryClient();

function RoofingRedirect() {
  useEffect(() => {
    window.location.replace('/industries/roofing');
  }, []);
  return null;
}

function SiteInteractions() {
  useEffect(() => {
    let audioContext: AudioContext | undefined;

    const addButtonMotion = (element: Element) => {
      if (element instanceof HTMLButtonElement && element.classList.contains('icon-btn')) return;
      const isButtonLink =
        element instanceof HTMLAnchorElement &&
        (element.classList.contains('button') ||
          (element.className.includes('rounded') && element.className.includes('bg-')));
      const isPrimaryButton =
        element instanceof HTMLButtonElement &&
        (element.getAttribute('type') === 'submit' || element.className.includes('bg-gradient'));
      if (!(element instanceof HTMLButtonElement) && !isButtonLink) return;

      element.classList.add('btn-animated');
      if (isButtonLink && element.className.includes('border')) {
        element.classList.add('btn-ghost');
      } else if (isButtonLink || isPrimaryButton) {
        element.classList.add('btn-solid');
      }
    };

    const addMotionToExistingButtons = () => {
      document.querySelectorAll('button, a').forEach(addButtonMotion);
    };

    const observer = new MutationObserver(addMotionToExistingButtons);
    observer.observe(document.body, { childList: true, subtree: true });
    addMotionToExistingButtons();

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clicked = target.closest('button, a, [role="button"], [data-sound]');
      if (!clicked || clicked.hasAttribute('disabled') || clicked.getAttribute('data-sound') === 'off') return;

      const sound = clicked.getAttribute('data-sound');
      if (document.documentElement.getAttribute('data-sfx') !== 'off') {
        const AudioContextConstructor = window.AudioContext;
        if (AudioContextConstructor) {
          audioContext ??= new AudioContextConstructor();
          if (audioContext.state === 'suspended') void audioContext.resume();

          const soundProfile =
            sound === 'select'
              ? [760, 320, 0.11, 0.14]
              : sound === 'success'
                ? [520, 880, 0.16, 0.18]
                : [620, 180, 0.09, 0.16];
          const [startFrequency, endFrequency, duration, peakGain] = soundProfile;
          const now = audioContext.currentTime;
          const oscillator = audioContext.createOscillator();
          const gain = audioContext.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(startFrequency, now);
          oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
          oscillator.connect(gain);
          gain.connect(audioContext.destination);
          oscillator.start(now);
          oscillator.stop(now + duration + 0.02);
          oscillator.onended = () => {
            gain.disconnect();
            oscillator.disconnect();
          };
        }
      }

      const animatedButton = target.closest('.btn-animated');
      if (!animatedButton) return;
      window.setTimeout(() => {
        animatedButton.classList.remove('pulse');
        void (animatedButton as HTMLElement).offsetWidth;
        animatedButton.classList.add('pulse');
        window.setTimeout(() => animatedButton.classList.remove('pulse'), 800);
      }, 0);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleClick, true);
      void audioContext?.close();
    };
  }, []);

  return null;
}

function Router() {
  const [location] = useLocation();

  useEffect(() => {
    const hashRedirects: Record<string,string> = {
      about:'/about',
      services:'/services',
      blog:'/blog',
      contact:'/contact',
      roofing:'/roofing'
    };
    const legacyHash = window.location.hash.slice(1);
    if(hashRedirects[legacyHash]){
      window.history.replaceState(null,'',hashRedirects[legacyHash]);
      window.scrollTo(0,0);
      return;
    }
    const hash = window.location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash))?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/local-seo" component={LocalSeoPage} />
      <Route path="/services/review-management" component={ReviewManagementPage} />
      <Route path="/services/social-media-management" component={SocialMediaManagementPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/audit" component={AuditPage} />
      <Route path="/connecting-link" component={AuditPage} />
      <Route path="/roofing" component={RoofingRedirect} />
      <Route path="/industries" component={IndustriesPage} />
      <Route path="/industries/roofing" component={RoofingPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/industries/clinics" component={ClinicsPage} />
      <Route path="/industries/products-services-smes" component={ProductsServicesPage} />
      <Route path="/texas" component={TexasPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
          <StickyCall />
        </WouterRouter>
        <SiteInteractions />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
