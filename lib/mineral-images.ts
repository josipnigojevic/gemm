const collectionImageVersion = "20261223";

export function mineralImagePath(slug: string) {
  return `/images/minerals/${slug}.jpg?v=${collectionImageVersion}`;
}
