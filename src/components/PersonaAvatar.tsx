import { useState } from "react";

interface PersonaAvatarProps {
  src: string;
  name: string;
  sizeClass?: string;
}

export function PersonaAvatar({
  src,
  name,
  sizeClass = "w-10 h-10",
}: PersonaAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${sizeClass} rounded-lg bg-indigo-950/80 border border-indigo-800/60 flex items-center justify-center text-sm font-semibold text-indigo-200 shrink-0`}
        aria-label={name}
      >
        {name.slice(0, 1).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} profile portrait`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-lg object-cover border border-zinc-800 shrink-0`}
    />
  );
}
