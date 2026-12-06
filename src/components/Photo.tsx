import { gallerySet, gallerySrc } from "../media.ts";

export function Photo({
  id,
  alt = "",
  className = "",
  priority = false,
  sizes = "(max-width: 720px) 100vw, 50vw",
}: {
  id: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <img
      className={className}
      src={gallerySrc(id)}
      srcSet={gallerySet(id)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
