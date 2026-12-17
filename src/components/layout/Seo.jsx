import { site } from '../../data/site'

/**
 * Per-page metadata using React 19's built-in <title>/<meta>/<link> hoisting
 * (no Helmet dependency). Crawlers that don't run JS get the same values from the
 * static HTML that scripts/postbuild.mjs writes for each route.
 */
export default function Seo({ title, description, path = '/', image = '/og.png', noindex = false, jsonLd }) {
  const url = `${site.url}${path}`
  const img = image.startsWith('http') ? image : `${site.url}${image}`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  )
}
