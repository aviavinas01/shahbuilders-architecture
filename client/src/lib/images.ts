export function optimizedImageUrl(source: string, width: number, quality: number): string {
  const imageUrl = new URL(source);
  imageUrl.searchParams.set('auto', 'format');
  imageUrl.searchParams.set('fit', 'crop');
  imageUrl.searchParams.set('w', String(width));
  imageUrl.searchParams.set('q', String(quality));
  return imageUrl.toString();
}

export function responsiveImageSrcSet(
  source: string,
  widths: number[],
  quality: number,
): string {
  return widths.map((width) => `${optimizedImageUrl(source, width, quality)} ${width}w`).join(', ');
}