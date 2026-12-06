import { useState } from "react";
import { media, productImage } from "./media.ts";
import type { Product, TextureId } from "./types.ts";

export function Texture({
  id,
  label,
  className = "",
}: {
  id: TextureId;
  label: string;
  className?: string;
}) {
  return <img className={`texture-photo ${className}`.trim()} src={media.textures[id]} alt={label} loading="lazy" decoding="async" />;
}

export function CanArt({ texture, title, side = false }: { texture: TextureId; title: string; side?: boolean }) {
  return (
    <div className={side ? "can side" : "can"} aria-hidden="true">
      <div className="can-cap" />
      <div className="can-body">
        <div className={`can-window texture texture-${texture}`} />
        <b>{title}</b>
        <small>Демо</small>
      </div>
    </div>
  );
}

export function Interior({ texture, caption }: { texture: TextureId; caption: string }) {
  return (
    <div className="interior" role="img" aria-label={`${caption}. Демонстрационный интерьер, не фото объекта`}>
      <div className={`interior-wall texture texture-${texture}`} />
      <div className="interior-window" />
      <div className="interior-plinth" />
      <div className="interior-floor" />
      <span>{caption}</span>
    </div>
  );
}

const frames = [
  { id: "can", name: "Банка" },
  { id: "side", name: "Бок банки" },
  { id: "macro", name: "Фактура" },
  { id: "room", name: "Интерьер" },
] as const;

export function Gallery({ product }: { product: Product }) {
  const [frame, setFrame] = useState<(typeof frames)[number]["id"]>("can");
  const photo = productImage(product.slug);
  return (
    <div className="gallery">
      <div className="gallery-stage">
        {frame === "can" ? <img className="texture-photo gallery-fill" src={photo} alt={product.name} loading="lazy" decoding="async" /> : null}
        {frame === "side" ? <img className="texture-photo gallery-fill" src={photo} alt="" loading="lazy" decoding="async" /> : null}
        {frame === "macro" ? <Texture id={product.texture} label={product.name} className="gallery-fill" /> : null}
        {frame === "room" ? <Interior texture={product.texture} caption={product.effectLine} /> : null}
      </div>
      <div className="gallery-thumbs" role="tablist" aria-label="Изображения">
        {frames.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={frame === item.id}
            className={frame === item.id ? "thumb active" : "thumb"}
            onClick={() => setFrame(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="muted gallery-note">Демонстрационное изображение. Фото банки, фактуры и интерьера Crost не подключены.</p>
    </div>
  );
}

export function VideoSlot({ texture, name }: { texture: TextureId; name: string }) {
  return (
    <div className="video-slot">
      <Texture id={texture} label="" className="video-still" />
      <div>
        <h2>Видео готовится</h2>
        <p>Ролик нанесения «{name}» не подключён. Чужое видео на эту страницу не ставится.</p>
      </div>
    </div>
  );
}
