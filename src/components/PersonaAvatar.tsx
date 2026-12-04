import { useState } from "react";

interface PersonaAvatarProps {
  src: string;
  name: string;
  sizeClass?: string;
  sizePx?: number;
}

function deriveResponsiveWebp(src: string): {
  src: string;
  srcSet?: string;
} {
  if (src.endsWith("-128.webp")) {
    const base = src.slice(0, -"-128.webp".length);
    return {
      src,
      srcSet: `${base}-128.webp 1x, ${base}-256.webp 2x`,
    };
  }
  return { src };
}

export function PersonaAvatar({
  src,
  name,
  sizeClass = "w-10 h-10",
  sizePx = 40,
}: PersonaAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${sizeClass} rounded-lg bg-indigo-950/80 border border-indigo-800/60 flex items-center justify-center text-sm font-semibold text-indigo-200 shrink-0`}
        style={{ width: sizePx, height: sizePx }}
        aria-label={`${name} profile portrait`}
      >
        {name.slice(0, 1).toUpperCase()}
      </div>
    );
  }

  const resolved = deriveResponsiveWebp(src);

  return (
    <img
      src={resolved.src}
      srcSet={resolved.srcSet}
      sizes={`${sizePx}px`}
      width={sizePx}
      height={sizePx}
      loading="lazy"
      decoding="async"
      alt={`${name} profile portrait`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-lg object-cover border border-zinc-800 shrink-0`}
    />
  );
}
