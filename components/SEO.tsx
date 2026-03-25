// SEO component for meta tags and JSON-LD
export default function SEO({ title, description, canonical, ogImage }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      {/* TODO: Add Twitter cards, JSON-LD, etc. */}
    </>
  );
}
