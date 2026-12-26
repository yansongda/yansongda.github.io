import logo from "@public/images/logo.jpg";
import pay from "@public/images/pay.jpeg";

/**
 * public/ 下的原图登记表：站点页面通过 astro:assets 优化输出，
 * 数据端点则直接输出稳定原图 URL（如 `/images/logo.jpg`），二者共用同一份文件。
 */
const images: Record<string, ImageMetadata> = {
  "/images/logo.jpg": logo,
  "/images/pay.jpeg": pay,
};

export const imageByPath = (path: string): ImageMetadata => {
  const image = images[path];

  if (!image) {
    throw new Error(`未在 src/utils/images.ts 登记的原图：${path}`);
  }

  return image;
};
