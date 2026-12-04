import { Helmet } from 'react-helmet-async';
import { GOOGLE_MAPS_URL } from '@/lib/location';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  noIndex?: boolean;
  schema?: Record<string, any>;
}

const DEFAULT_SEO = {
  title: 'Soluções Digitais - Desenvolvimento de Software',
  description: 'Soluções digitais e otimização do Google Empresas em Foz do Iguaçu para aumentar a visibilidade do seu negócio e atrair novos clientes todos os dias.',
  keywords: 'Soluções Digitais, Google Empresas, SEO local, Foz do Iguaçu, presença digital, desenvolvimento de software',
  image: 'https://www.srluissimon.com/og-image.jpg',
  url: 'https://www.srluissimon.com',
  type: 'website',
};

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  noIndex = false,
  schema
}) => {
  const seoTitle = title ? `${title} | Soluções Digitais` : DEFAULT_SEO.title;
  const seoDescription = description || DEFAULT_SEO.description;
  const seoKeywords = keywords || DEFAULT_SEO.keywords;
  const seoImage = image || DEFAULT_SEO.image;
  const seoUrl = url || DEFAULT_SEO.url;

  return (
    <Helmet>
      {/* Título da página */}
      <title>{seoTitle}</title>

      {/* Meta tags básicas */}
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Soluções Digitais" />
      <meta property="og:locale" content="pt_BR" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />

      {/* Canonical URL */}
      <link rel="canonical" href={seoUrl} />

      {/* Schema.org JSON-LD personalizado */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

// Schemas pré-definidos para diferentes tipos de página
export const SCHEMA_TEMPLATES = {
  homepage: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Soluções Digitais",
    "url": "https://www.srluissimon.com",
    "logo": "https://www.srluissimon.com/logos/logo.png",
    "description": "Soluções digitais e otimização estratégica do Google Empresas para empresas em Foz do Iguaçu e região",
    "foundingDate": "2023",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+55-54-99710-9051",
      "contactType": "customer service",
      "availableLanguage": "Portuguese"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR",
      "addressRegion": "PR",
      "addressLocality": "Foz do Iguaçu"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -25.5125266,
      "longitude": -54.5386199
    },
    "sameAs": [
      "https://www.linkedin.com/in/luis-eduardo-simon/",
      "https://www.instagram.com/sr.luissimon/",
      GOOGLE_MAPS_URL
    ]
  },

  services: {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Desenvolvimento de Software",
    "provider": {
      "@type": "Organization",
      "name": "Soluções Digitais"
    },
    "areaServed": "Brasil",
    "description": "Serviços de desenvolvimento de software, aplicações web e mobile"
  },

  contact: {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Soluções Digitais",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+55-54-99710-9051",
        "contactType": "customer service"
      }
    }
  },

  blog: {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Soluções Digitais Blog",
    "description": "Blog técnico sobre desenvolvimento de software e tecnologia",
    "publisher": {
      "@type": "Organization",
      "name": "Soluções Digitais"
    }
  },

  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Soluções Digitais",
    "url": "https://www.srluissimon.com",
    "logo": "https://www.srluissimon.com/logo.png",
    "description": "Soluções digitais e otimização estratégica do Google Empresas para empresas em Foz do Iguaçu e região",
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR",
      "addressRegion": "PR",
      "addressLocality": "Foz do Iguaçu"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+55-54-99710-9051",
      "contactType": "customer service",
      "availableLanguage": ["Portuguese", "English"]
    }
  },
}; 