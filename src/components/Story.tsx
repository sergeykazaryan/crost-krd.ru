import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { galleryFrame } from "../media.ts";
import { Photo } from "./Photo.tsx";

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <p className="arrow-row">
      <Link className="arrow-link" to={to}>
        {children}
        <span aria-hidden="true"> →</span>
      </Link>
    </p>
  );
}

export function NextStop({ to, children }: { to: string; children: ReactNode }) {
  return (
    <p className="next-stop">
      <Link className="arrow-link" to={to}>
        {children}
        <span aria-hidden="true"> →</span>
      </Link>
    </p>
  );
}

const audiences = [
  ["/private-buyers", "Частным покупателям"],
  ["/masters", "Мастерам"],
  ["/designers", "Дизайнерам"],
  ["/contractors", "Подрядным организациям"],
  ["/builders", "Строительным компаниям"],
] as const;

export function AudienceLine() {
  return (
    <p className="audience-line">
      {audiences.map(([to, label], index) => (
        <span key={to}>
          {index > 0 ? <span className="audience-dot" aria-hidden="true"> · </span> : null}
          <Link to={to}>{label}</Link>
        </span>
      ))}
    </p>
  );
}

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!document.documentElement.classList.contains("motion")) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={shown ? "reveal in" : "reveal"}>
      {children}
    </div>
  );
}

export function StoryFigure({
  id,
  alt,
  priority = false,
}: {
  id: string;
  alt: string;
  priority?: boolean;
}) {
  const frame = galleryFrame(id);
  return (
    <figure className="story-bleed" style={{ ["--frame" as string]: `${frame}px` }}>
      <Photo
        id={id}
        alt={alt}
        priority={priority}
        className="story-photo"
        sizes={`(min-width: ${frame}px) ${frame}px, 100vw`}
      />
    </figure>
  );
}

export function Still({
  src,
  alt,
  frame,
  width,
  height,
}: {
  src: string;
  alt: string;
  frame: number;
  width: number;
  height: number;
}) {
  return (
    <figure className="story-bleed" style={{ ["--frame" as string]: `${frame}px` }}>
      <img className="story-photo" src={src} alt={alt} width={width} height={height} />
    </figure>
  );
}
