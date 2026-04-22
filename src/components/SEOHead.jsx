import { useEffect } from 'react';

/**
 * SEOHead — updates document <title> and key <meta> tags on each route.
 * No external dependency required; pure DOM manipulation.
 *
 * Props:
 *   title       {string}  Full page title
 *   description {string}  Meta description (≤160 chars)
 *   canonical   {string}  Canonical URL for this page
 *   ogTitle     {string}  Optional OG title override
 *   ogDesc      {string}  Optional OG description override
 *   schema      {object}  Optional JSON-LD schema object
 */
const SEOHead = ({ title, description, canonical, ogTitle, ogDesc, schema }) => {
  useEffect(() => {
    // ── Title
    if (title) document.title = title;

    // ── Helper to upsert a <meta> tag
    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
        el.setAttribute(attrName.trim(), attrVal.replace(/"/g, '').trim());
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', ogTitle || title);
    setMeta('meta[property="og:description"]', 'content', ogDesc || description);
    setMeta('meta[property="og:url"]', 'content', canonical || window.location.href);

    // ── Canonical link
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    // ── JSON-LD schema injection / update
    if (schema) {
      const id = `ld-json-${(title || 'page').replace(/\s+/g, '-').toLowerCase()}`;
      let script = document.getElementById(id);
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    }
  }, [title, description, canonical, ogTitle, ogDesc, schema]);

  return null;
};

export default SEOHead;
