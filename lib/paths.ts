export const assetPaths = {
  photo: (id: string) => `cards/${id}/photo.jpg`,
  art: (id: string) => `cards/${id}/art.png`,
  preview: (id: string, side: "front" | "back") => `cards/${id}/preview-${side}.png`,
  final: (id: string, side: "front" | "back") => `cards/${id}/final-${side}.png`,
  pdf: (id: string) => `cards/${id}/pack.pdf`,
  extra: (id: string, kind: "comic" | "coloring" | "poster") => `cards/${id}/${kind}.png`,
};

export function allAssetPaths(id: string): string[] {
  return [
    assetPaths.photo(id),
    assetPaths.art(id),
    assetPaths.preview(id, "front"),
    assetPaths.preview(id, "back"),
    assetPaths.final(id, "front"),
    assetPaths.final(id, "back"),
    assetPaths.pdf(id),
    assetPaths.extra(id, "comic"),
    assetPaths.extra(id, "coloring"),
    assetPaths.extra(id, "poster"),
  ];
}
