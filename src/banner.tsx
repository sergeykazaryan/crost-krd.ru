import { media } from "./media.ts";

export function PageBanner({
  title,
  image,
  badge,
}: {
  title: string;
  image: string;
  badge?: string;
}) {
  return (
    <section className="page-banner">
      <img className="page-banner-photo" src={image} alt="" loading="lazy" decoding="async" />
      <div className="page-banner-copy">
        <img className="wordmark" src={media.brand.wordmark} alt="CROST" />
        <h1>{title}</h1>
      </div>
      {badge ? <img className="page-badge" src={badge} alt="Натуральный продукт. Известь" /> : null}
    </section>
  );
}
