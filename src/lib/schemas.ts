// Central schema definitions for AV Valley
// Each function returns a specific JSON-LD schema for a page

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.avvalley.com",
    "name": "AV Valley",
    "image": "https://www.avvalley.com/images/AVValley-Logo.png",
    "description": "Professional outdoor stage and AV rentals for events, churches, festivals, conferences, and production companies in Arizona.",
    "url": "https://www.avvalley.com",
    "telephone": "480-567-4215",
    "email": "info@avvalley.com",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61572576460630"
    ],
    "hasMap": "https://www.google.com/maps/place/?q=place_id:ChIJe4535MIJK4cRqcadwb3UUxw",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Phoenix",
      "addressRegion": "AZ",
      "addressCountry": "US"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Phoenix"
      },
      {
        "@type": "City",
        "name": "Mesa"
      },
      {
        "@type": "City",
        "name": "Tempe"
      },
      {
        "@type": "City",
        "name": "Chandler"
      },
      {
        "@type": "City",
        "name": "Gilbert"
      },
      {
        "@type": "City",
        "name": "Scottsdale"
      },
      {
        "@type": "City",
        "name": "San Tan Valley"
      },
      {
        "@type": "City",
        "name": "Peoria"
      },
      {
        "@type": "City",
        "name": "Glendale"
      },
      {
        "@type": "City",
        "name": "Litchfield Park"
      }
    ],
    "serviceType": [
      "Stage Rental",
      "AV Equipment Rental",
      "Projector Rental",
      "LED Wall Rental",
      "Silent Disco Rental",
      "Projection Mapping",
      "Outdoor Movie Rental",
      "Event AV Packages",
      "Event Equipment Rental"
    ],
    "makesOffer": [
      {
        "@type": "Service",
        "name": "LED Wall Rental",
        "url": "https://www.avvalley.com/led-wall-rental"
      },
      {
        "@type": "Service",
        "name": "Event AV Packages",
        "url": "https://www.avvalley.com/event-av-packages"
      },
      {
        "@type": "Service",
        "name": "Mobile Stage Rental",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "Projector Rental",
        "url": "https://www.avvalley.com/rent-projector"
      },
      {
        "@type": "Service",
        "name": "Projector Purchase",
        "url": "https://www.avvalley.com/purchase-projector"
      },
      {
        "@type": "Service",
        "name": "Projection Mapping",
        "url": "https://www.avvalley.com/projection-mapping"
      },
      {
        "@type": "Service",
        "name": "Silent Disco Rental",
        "url": "https://www.avvalley.com/silent-disco-rentals"
      },
      {
        "@type": "Service",
        "name": "Outdoor Movie Rental",
        "url": "https://www.avvalley.com/outdoor-movie-rentals"
      }
    ]
  };
}

export function getMobileStageRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mobile Stage Rental",
    "description": "Professional 22' × 20' mobile outdoor stage rental for concerts, festivals, churches, corporate events, and community gatherings in Phoenix, Mesa, and San Tan Valley, Arizona.",
    "url": "https://www.avvalley.com/mobile-stage-rental",
    "image": "https://media.avvalley.com/media/stage-banner.jpg",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com",
      "name": "AV Valley",
      "telephone": "480-567-4215",
      "email": "info@avvalley.com"
    },
    "serviceType": "Equipment Rental",
    "areaServed": [
      {
        "@type": "City",
        "name": "Phoenix",
        "addressCountry": "US",
        "addressRegion": "AZ"
      },
      {
        "@type": "City",
        "name": "Mesa",
        "addressCountry": "US",
        "addressRegion": "AZ"
      },
      {
        "@type": "City",
        "name": "San Tan Valley",
        "addressCountry": "US",
        "addressRegion": "AZ"
      },
      {
        "@type": "City",
        "name": "Scottsdale",
        "addressCountry": "US",
        "addressRegion": "AZ"
      },
      {
        "@type": "City",
        "name": "Tempe",
        "addressCountry": "US",
        "addressRegion": "AZ"
      },
      {
        "@type": "City",
        "name": "Chandler",
        "addressCountry": "US",
        "addressRegion": "AZ"
      }
    ],
    "priceRange": "$3000 - $10000+",
    "aggregateOffer": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "3000",
      "highPrice": "10000",
      "offerCount": "4",
      "availability": "https://schema.org/InStock",
      "offers": [
        {
          "@type": "Offer",
          "name": "Stage-Only Rental",
          "description": "Portable outdoor stage delivery, setup, and breakdown. Perfect for customers with their own AV or production team.",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Stage + Sound System Rental",
          "description": "Professional stage with main speakers, mixer, and microphones. Ideal for speaking events, churches, and smaller productions.",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Band-Ready Package",
          "description": "Stage with line-array sound system, subwoofers, stage monitors, mixer, microphones, and stage lighting. Perfect for concerts, festivals, and live bands.",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Full Event AV Package",
          "description": "Complete stage with professional sound, lighting, LED walls or projection screens, podium, and event-specific equipment. For larger productions requiring coordinated staging and AV.",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        }
      ]
    },
    "makesOffer": [
      {
        "@type": "Service",
        "name": "Outdoor Concert Stage Rental",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "Church Outdoor Stage Rental",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "Corporate Event Stage Rental",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "Wedding Ceremony Stage Rental",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "Nonprofit & Community Event Stage",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      },
      {
        "@type": "Service",
        "name": "B2B Stage Rental for AV Companies",
        "url": "https://www.avvalley.com/mobile-stage-rental"
      }
    ]
  };
}

export function getProjectorRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Projector Rental",
    "description": "Professional Christie and Barco projector rentals for outdoor events, churches, conferences, and production companies in Arizona.",
    "url": "https://www.avvalley.com/rent-projector",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com"
    },
    "serviceType": "Equipment Rental",
    "areaServed": {
      "@type": "GeoShape",
      "addressCountry": "US",
      "addressRegion": "AZ"
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "USD"
    }
  };
}

export function getProjectorPurchaseSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Projector Purchase",
    "description": "Buy Christie and Barco professional projectors for outdoor events, churches, venues, and production companies.",
    "url": "https://www.avvalley.com/purchase-projector",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com"
    },
    "serviceType": "Equipment Sales",
    "areaServed": {
      "@type": "GeoShape",
      "addressCountry": "US",
      "addressRegion": "AZ"
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "Christie Roadster HD20K-J",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD",
        "price": "Contact for Pricing"
      },
      {
        "@type": "Offer",
        "name": "Christie HD14K-M",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD",
        "price": "Contact for Pricing"
      },
      {
        "@type": "Offer",
        "name": "Barco HDX-W20 FLEX",
        "availability": "https://schema.org/PreOrder",
        "priceCurrency": "USD",
        "price": "Contact for Pricing"
      }
    ]
  };
}

export function getProjectionMappingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Projection Mapping Services",
    "description": "Professional projection mapping services for events, installations, and architectural projection in Arizona.",
    "url": "https://www.avvalley.com/projection-mapping",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com"
    },
    "serviceType": "Audio Visual Service",
    "areaServed": {
      "@type": "GeoShape",
      "addressCountry": "US",
      "addressRegion": "AZ"
    }
  };
}

export function getSilentDiscoRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Silent Disco Rental",
    "description": "Wireless silent disco headphone rentals for parties, weddings, schools, churches, festivals, corporate events, and outdoor experiences in Arizona.",
    "url": "https://www.avvalley.com/silent-disco-rentals",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com"
    },
    "serviceType": "Equipment Rental",
    "areaServed": {
      "@type": "GeoShape",
      "addressCountry": "US",
      "addressRegion": "AZ"
    },
    "priceRange": "$5/headphone per day",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "USD",
      "price": "5"
    }
  };
}

export function getOutdoorMovieRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Outdoor Movie Screen Rental",
    "description": "Professional air screen and projection rentals for outdoor movie nights, backyard events, and community gatherings in Arizona.",
    "url": "https://www.avvalley.com/outdoor-movie-rentals",
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com"
    },
    "serviceType": "Equipment Rental",
    "areaServed": {
      "@type": "GeoShape",
      "addressCountry": "US",
      "addressRegion": "AZ"
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "Backyard Screen (Small) - 24' x 14'",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Giant Screen (Large) - 40' x 22'",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD"
      }
    ]
  };
}

export function getHomepageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "AV Valley",
    "url": "https://www.avvalley.com",
    "description": "Professional outdoor stage and AV rentals for events, churches, festivals, conferences, and production companies.",
    "publisher": {
      "@type": "LocalBusiness",
      "@id": "https://www.avvalley.com",
      "name": "AV Valley"
    }
  };
}

// FAQ Schema - Generic function that accepts Q&A pairs
export function getFAQSchema(faqItems: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
}

// ---------------------------------------------------------------------------
// Added: LED wall, event AV packages, service area pages, breadcrumbs.
// Business facts (phone, email, address policy) live in getOrganizationSchema();
// these functions only reference the business by @id so nothing drifts.
// No street address is published (it is hidden on the Google Business Profile).
// ---------------------------------------------------------------------------

const SITE_URL = "https://www.avvalley.com";

const BUSINESS_REF = {
  "@type": "LocalBusiness",
  "@id": SITE_URL,
  "name": "AV Valley"
};

export function getBreadcrumbSchema(crumbs: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": c.name,
      "item": `${SITE_URL}${c.path}`
    }))
  };
}

export function getLedWallRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "LED Wall Rental",
    "description": "Outdoor LED video wall rental for stages, festivals, churches, camps, and corporate events in Phoenix, Mesa, Tempe, and the Greater Phoenix area, with delivery, setup, and teardown.",
    "url": `${SITE_URL}/led-wall-rental`,
    "serviceType": "LED Video Wall Rental",
    "provider": BUSINESS_REF,
    "areaServed": ["Phoenix", "Mesa", "Tempe", "Chandler", "Gilbert", "Scottsdale", "Peoria", "Glendale"].map((name) => ({
      "@type": "City",
      "name": name,
      "addressRegion": "AZ",
      "addressCountry": "US"
    }))
  };
}

export function getEventAvPackagesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Event AV Packages",
    "description": "Coordinated outdoor event AV packages combining a mobile stage, sound, lighting, and LED walls or screens, with delivery, setup, and teardown across the Greater Phoenix area.",
    "url": `${SITE_URL}/event-av-packages`,
    "serviceType": "Event AV Package Rental",
    "provider": BUSINESS_REF,
    "areaServed": ["Phoenix", "Mesa", "Tempe", "Chandler", "Gilbert", "Scottsdale", "Peoria", "Glendale"].map((name) => ({
      "@type": "City",
      "name": name,
      "addressRegion": "AZ",
      "addressCountry": "US"
    }))
  };
}

export function getServiceAreaSchema(area: { slug: string; city: string; stateCode: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Stage, LED Wall & AV Rental in ${area.city}, ${area.stateCode}`,
    "description": area.description,
    "url": `${SITE_URL}/service-areas/${area.slug}`,
    "serviceType": "Outdoor Stage and AV Equipment Rental",
    "provider": BUSINESS_REF,
    "areaServed": {
      "@type": "City",
      "name": area.city,
      "addressRegion": area.stateCode,
      "addressCountry": "US"
    }
  };
}
