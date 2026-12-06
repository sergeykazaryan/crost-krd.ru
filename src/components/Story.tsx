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
  const [phase, setPhase] = useState<"visible" | "pending" | "in">("visible");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver !== "function") return;

    let observer: IntersectionObserver | null = null;
    let timer = 0;
    let armed = false;
    let closed = false;

    const show = () => {
      if (closed) return;
      setPhase("in");
    };

    try {
      observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.some((entry) => entry.isIntersecting);
          if (!armed) {
            armed = true;
            if (hit) observer?.disconnect();
            return;
          }
          if (!hit) return;
          setPhase("pending");
          window.requestAnimationFrame(() => show());
        },
        { threshold: 0.05, rootMargin: "0px 0px 8% 0px" },
      );
      observer.observe(node);
    } catch {
      return;
    }

    timer = window.setTimeout(() => {
      show();
      observer?.disconnect();
    }, 900);

    return () => {
      closed = true;
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, []);

  const className = phase === "pending" ? "reveal pending" : phase === "in" ? "reveal in" : "reveal";
  return (
    <div ref={ref} className={className}>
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
