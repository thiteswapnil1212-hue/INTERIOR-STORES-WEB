const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "@id": "https://mauliinterior-stores-web.vercel.app/#business",
  name: "Mauli Interior",
  description:
    "Mauli Interior is a family furnishing business in Moshi, Pune, with a workshop in Bhosari. It makes custom sofas, curtains, beds, mattresses, wall panels, bed panels and cushions, and offers home visits.",
  url: "https://mauliinterior-stores-web.vercel.app/",
  telephone: "+91 99212 60926",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91 99212 60926", contactType: "sales" },
    { "@type": "ContactPoint", telephone: "+91 82088 11046", contactType: "sales" },
  ],
  sameAs: ["https://www.instagram.com/mauli_interior._"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Alankapuram Road, Godawn Chowk",
    addressLocality: "Moshi, Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "Pimpri-Chinchwad" },
    { "@type": "Place", name: "Bhosari" },
    { "@type": "Place", name: "Moshi" },
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Sofas" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Curtains" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Beds & Mattresses" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wall & Bed Panels" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cushions" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Visits" } },
  ],
};

export default function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
    />
  );
}
