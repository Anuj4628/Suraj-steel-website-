import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products, getMaterial } from '../../data/productCatalog';
import { extractMaterialId } from '../../data/seoSlugs';

const BASE_TITLE = 'Suraj Piping | Industrial Steel Pipes, Fittings & Engineering Solutions';
const BASE_DESCRIPTION =
  'Suraj Piping - High-Integrity Industrial Piping Solutions, Premium Steel & Nickel Alloys, Precision Engineered Fittings and Global Supply.';

function upsertMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = BASE_TITLE;
    let description = BASE_DESCRIPTION;

    const segments = pathname.split('/').filter(Boolean);

    if (segments[0] === 'about') {
      title = 'About Us | Suraj Pipe And Fitting - Mumbai Manufacturer & Stockist';
      description =
        'Learn about Suraj Pipe And Fitting, an ISO-focused manufacturer and global stockist of forged fittings, flanges, pipes, and industrial alloys in Mumbai.';
    } else if (segments[0] === 'products') {
      if (segments.length === 1) {
        title = 'Industrial Products Catalog | Suraj Pipe And Fitting';
        description =
          'Explore precision-engineered Forge Fittings, Flanges, Buttweld Fittings, Fasteners, Pipes & Tubes, Sheets & Plates, and Rods & Bars.';
      } else if (segments.length === 2) {
        const product = products.find((p) => p.id === segments[1]);
        if (product) {
          title = `${product.name} | Suraj Pipe And Fitting`;
          description = product.shortDesc || BASE_DESCRIPTION;
        }
      } else if (segments.length === 3) {
        const product = products.find((p) => p.id === segments[1]);
        const materialId = extractMaterialId(segments[2]);
        const material = getMaterial(materialId);
        if (product && material) {
          title = `${material.name} ${product.name} | Suraj Pipe And Fitting`;
          description = `High-integrity ${material.name} ${product.name} manufactured and stocked by Suraj Pipe And Fitting, Mumbai. ${product.shortDesc || ''}`.trim();
        }
      } else if (segments.length >= 4) {
        const product = products.find((p) => p.id === segments[1]);
        const materialId = extractMaterialId(segments[2]);
        const material = getMaterial(materialId);
        if (product && material) {
          title = `${material.name} ${product.name} Grade Specifications | Suraj Pipe And Fitting`;
          description = `Technical metallurgy, chemical composition, and mechanical properties for ${material.name} ${product.name} at Suraj Pipe And Fitting.`;
        }
      }
    } else if (segments[0] === 'materials') {
      if (segments.length === 1) {
        title = 'Industrial Materials & Alloys | Suraj Pipe And Fitting';
        description =
          'Browse 9 industrial metallurgical families including Stainless Steel, Carbon Steel, Alloy Steel, Duplex, Monel, Nickel, Inconel, Copper, and Titanium.';
      } else if (segments.length >= 2) {
        const material = getMaterial(segments[1]);
        if (material) {
          title = `${material.name} Piping Products & Grades | Suraj Pipe And Fitting`;
          description = material.shortDesc || `${material.name} pipes, fittings, flanges, and fasteners supplied by Suraj Pipe And Fitting.`;
        }
      }
    } else if (segments[0] === 'certificates') {
      title = 'Quality & Certifications | Suraj Pipe And Fitting';
      description =
        'ISO 9001:2015, IBR, and EN 10204 Type 3.1 & 3.2 Mill Test Certificates ensuring total operational integrity.';
    } else if (segments[0] === 'contact') {
      title = 'Contact Us & Request a Quote | Suraj Pipe And Fitting';
      description =
        'Contact Suraj Pipe And Fitting in Mumbai for industrial piping inquiries, technical datasheets, and fast project quotations.';
    }

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname === '/' ? '/' : pathname}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [pathname]);

  return null;
}
