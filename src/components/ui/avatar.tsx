import { initials } from "@/lib/format";

const palettes = [
  "bg-[#d9e1ee] text-[#16325c]",
  "bg-[#e7e2d6] text-[#3f3a30]",
  "bg-[#dce6df] text-[#234033]",
  "bg-[#eadfe4] text-[#4a3040]",
  "bg-[#e4e0ee] text-[#32284a]",
];

function paletteFor(seed: string): string {
  let hash = 0;
  for (const char of seed) {
    hash = (hash + char.charCodeAt(0) * 17) % palettes.length;
  }
  return palettes[hash] ?? palettes[0];
}

export function Avatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg"
      ? "h-16 w-16 text-lg"
      : size === "sm"
        ? "h-9 w-9 text-xs"
        : "h-11 w-11 text-sm";

  return (
    <div
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${sizeClass} ${paletteFor(name)}`}
    >
      {initials(name)}
    </div>
  );
}
