import { useEffect } from 'react';

export type SEOProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  robots?: string;
};

export function SEO({ title, description, path, image = 'https://visibl.digital/og/home.svg', robots = 'index, follow' }: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        const isProperty = selector.includes('property');
        element.setAttribute(isProperty ? 'property' : 'name', isProperty
          ? selector.match(/property="([^"]+)"/)?.[1] ?? ''
          : selector.match(/name="([^"]+)"/)?.[1] ?? '');
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, content);
    };

    setMeta('meta[name="robots"]', 'content', robots);
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `https://visibl.digital${path}`);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://visibl.digital${path}`;
  }, [title, description, path, image, robots]);

  return null;
}
