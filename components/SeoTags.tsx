type SeoTagsProps = {
  title: string;
  description?: string;
  url?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  publishedTime?: string;
  canonical?: string;
};

export default function SeoTags({
  title,
  description,
  url,
  image,
  imageWidth,
  imageHeight,
  type = "website",
  publishedTime,
  canonical,
}: SeoTagsProps) {
  return (
    <>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      <meta property="og:title" content={title} />
      {description ? <meta property="og:description" content={description} /> : null}
      {url ? <meta property="og:url" content={url} /> : null}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Yaw Antwi Owusu" />
      {image ? <meta property="og:image" content={image} /> : null}
      {image && imageWidth ? (
        <meta property="og:image:width" content={String(imageWidth)} />
      ) : null}
      {image && imageHeight ? (
        <meta property="og:image:height" content={String(imageHeight)} />
      ) : null}
      {publishedTime ? (
        <meta property="article:published_time" content={publishedTime} />
      ) : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description ? <meta name="twitter:description" content={description} /> : null}
      {image ? <meta name="twitter:image" content={image} /> : null}
    </>
  );
}
