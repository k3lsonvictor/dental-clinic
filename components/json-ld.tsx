const schema = [
  {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Dentist", "MedicalBusiness"],
    name: "Sorriso e Cuidado Clínica Odontológica",
    url: "https://sorrisoecuidado.com.br",
    image: "https://sorrisoecuidado.com.br/opengraph-image",
    telephone: "+55 85 99999-9999",
    priceRange: "$$$",
    medicalSpecialty: [
      "Dentistry",
      "Cosmetic Dentistry",
      "Orthodontics",
      "Dental Implants",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Beira Mar, 1200",
      addressLocality: "Fortaleza",
      addressRegion: "CE",
      postalCode: "60165-121",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -3.7319,
      longitude: -38.5267,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: ["https://instagram.com/sorrisoecuidado"],
  },
];

export function JsonLd() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      type="application/ld+json"
    />
  );
}
