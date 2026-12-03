/**
 * Static-export image loader. scripts/postbuild.mjs writes every local raster image
 * in every configured width to out/_img/<path>-<width>.webp.
 * In dev the original file is served as is.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV === "development" || !src.startsWith("/") || src.endsWith(".svg")) return src;
  return `/_img${src.replace(/\.(webp|png|jpe?g)$/i, "")}-${width}.webp`;
}
