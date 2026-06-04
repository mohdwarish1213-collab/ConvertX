import { useEffect } from 'react';
import { Tool, ToolCategory } from '../types';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl: string;
  schema?: any; // JSON-LD schema block
}

export default function SEOHead({ title, description, canonicalUrl, schema }: SEOHeadProps) {
  useEffect(() => {
    // 1. Update document title
    document.title = title;

    // 2. Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // 3. Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // 4. Update Open Graph Meta tag indicators
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    // 5. Ingress Schema tags
    let schemaScript = document.getElementById('json-ld-schema-script');
    if (schemaScript) {
      schemaScript.remove();
    }

    if (schema) {
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('id', 'json-ld-schema-script');
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.innerHTML = JSON.stringify(schema);
      document.head.appendChild(schemaScript);
    }

    // Cleanup on unmount
    return () => {
      if (schemaScript) {
        schemaScript.remove();
      }
    };
  }, [title, description, canonicalUrl, schema]);

  return null;
}

// Function to construct rich WebSite Sitelinks Search schema
export function getHomeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "FluxKit",
    "url": "https://fluxkit.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://fluxkit.com/?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };
}

// Function to construct visual Breadcrumb schema
export function getBreadcrumbSchema(steps: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": steps.map((step, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": step.name,
      "item": `https://fluxkit.com${step.url}`
    }))
  };
}

// Function to construct rich WebApplication/Tool schema
export function getToolSchema(tool: Tool) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.name,
    "url": `https://fluxkit.com/#/${tool.slug}`,
    "description": tool.shortDescription,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires HTML5 Canvas and JavaScript running with full support.",
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": tool.rating.toString(),
      "ratingCount": tool.ratingCount.toString(),
      "bestRating": "5",
      "worstRating": "1"
    }
  };
}

// Function to construct rich FAQ list schema
export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}
