import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

/** Sets the browser tab title for the current page. */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    const base = `${siteConfig.title} – ${siteConfig.tagline}`;
    document.title = pageTitle ? `${pageTitle} · ${siteConfig.title}` : base;
  }, [pageTitle]);
}
