import type { MediaPlaceholder as MediaPlaceholderType } from "@/types/social";

const tones: Record<MediaPlaceholderType["tone"], string> = {
  stadium: "from-[#2a3b55] via-[#4a5d78] to-[#8b95a3]",
  pitch: "from-[#355244] via-[#4f6d5b] to-[#8aa090]",
  crowd: "from-[#3d4450] via-[#5c6573] to-[#9aa1ab]",
  training: "from-[#3b4654] via-[#5d6b78] to-[#a8b0b8]",
  city: "from-[#3a4654] via-[#6a7380] to-[#b7b1a6]",
};

export function MediaPlaceholder({ media }: { media: MediaPlaceholderType }) {
  return (
    <div
      className={`relative mt-3 overflow-hidden rounded-2xl bg-gradient-to-br ${tones[media.tone]} aspect-[16/9]`}
      role="img"
      aria-label={media.label}
    >
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(90deg,transparent_0,transparent_48%,rgba(255,255,255,.18)_49%,transparent_51%),linear-gradient(transparent_0,transparent_48%,rgba(255,255,255,.12)_49%,transparent_51%)] [background-size:48px_48px]" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-4 py-3">
        <p className="text-sm font-medium text-white">{media.label}</p>
        <p className="text-xs text-white/80">Görsel yer tutucu</p>
      </div>
    </div>
  );
}
