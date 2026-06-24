import Image from "next/image";
import type { ImageRef } from "@/content/schema";

/**
 * Wrapper de imagem (FR-025/026): alt obrigatório (vem do conteúdo) e
 * carregamento otimizado/progressivo via next/image. Usa `fill` dentro de um
 * contêiner com proporção definida para evitar layout shift (CLS).
 */
export function Media({
  image,
  aspect = "4 / 3",
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  imgClassName = "",
  priority = false,
}: {
  image: ImageRef;
  aspect?: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-black/[0.04] ${className}`}
      style={{ aspectRatio: aspect }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
