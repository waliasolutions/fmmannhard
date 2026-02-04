export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mannhard',
    url: 'https://mannhard.ch',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Musterstrasse 1',
      addressLocality: 'Zürich',
      postalCode: '8000',
      addressCountry: 'CH'
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
