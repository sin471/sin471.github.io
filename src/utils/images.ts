import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{png,jpg,jpeg,webp,avif,gif,svg}',
  { eager: true },
);

/**
 * コンテンツ側の `/images/foo.png` 形式のパスを src/assets/images 配下の ImageMetadata に解決する。
 * 外部 URL はそのまま返す。
 */
export function resolveImage(src: string): ImageMetadata | string {
  if (/^(?:[a-z+]+:)?\/\//i.test(src)) return src;
  const name = src.replace(/^\/?images\//, '');
  const mod = images[`/src/assets/images/${name}`];
  if (!mod) throw new Error(`Image not found in src/assets/images: ${src}`);
  return mod.default;
}

/**
 * スキルのアイコン（devicon, MIT）。CDN に頼らず src/assets/images/skills から配信する。
 * 追加するときは https://github.com/devicons/devicon の `<名前>-original.svg` を `<名前>.svg` で置く。
 * linux だけは元の SVG が 190KB あるため、192px の WebP にしている。
 */
const skillIcons = import.meta.glob<string>('/src/assets/images/skills/*.{svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** 見つからないアイコンは linux で代替する */
export function resolveSkillIcon(icon: string): string {
  const dir = '/src/assets/images/skills';
  return skillIcons[`${dir}/${icon}.svg`] ?? skillIcons[`${dir}/${icon}.webp`] ?? skillIcons[`${dir}/linux.webp`];
}
