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

const queryClient = new QueryClient();

function RoofingRedirect() {
  useEffect(() => {
    window.location.replace('/industries/roofing');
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
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
