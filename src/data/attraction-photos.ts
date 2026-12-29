import { CITIES } from "./site";

const attractionPhotos = import.meta.glob<string>("../assets/passeios/*/*/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

function photosFor(folder: string) {
  const prefix = `../assets/passeios/${folder}/`;
  return Object.keys(attractionPhotos)
    .filter((path) => path.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))
    .map((path) => attractionPhotos[path]);
}

export const CITIES_WITH_PHOTOS = CITIES.map((city) => ({
  ...city,
  attractions: city.attractions.map((attraction) => ({
    ...attraction,
    images: photosFor(attraction.folder),
  })),
}));
