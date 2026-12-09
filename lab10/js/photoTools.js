export const searchPhotos = (photos, query) => {
  const needle = query.trim().toLowerCase();
  return photos.filter(p => [p.name, p.place, ...p.tags].some(s => s.toLowerCase().includes(needle)));
};
export const byPlace = (photos, place) => photos.filter(p => p.place === place);
export const byTag = (photos, tag) => photos.filter(p => p.tags.includes(tag));
export const byLikes = photos => [...photos].sort((a, b) => b.likes - a.likes || a.id - b.id);
export const newest = photos => [...photos].sort((a, b) => b.date.localeCompare(a.date));
export const titles = photos => photos.map(p => p.name);
export const places = photos => [...new Set(photos.map(p => p.place))];
export const topThree = photos => byLikes(photos).slice(0, 3);
