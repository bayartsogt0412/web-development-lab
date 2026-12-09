export const renamePhoto = (photo, name) => ({ ...photo, name });
export const movePhoto = (photo, place) => ({ ...photo, place });
export const addTag = (photo, tag) => ({ ...photo, tags: [...new Set([...photo.tags, tag])] });
export const removeTag = (photo, tag) => ({ ...photo, tags: photo.tags.filter(t => t !== tag) });
export const summary = ({ id, name, place }) => ({ id, name, place });
export const withoutLikes = ({ likes, ...rest }) => rest;
export const indexById = photos => Object.fromEntries(photos.map(p => [p.id, structuredClone(p)]));
export const groupByPlace = photos => {
  const copies = structuredClone(photos);
  if (typeof Object.groupBy === 'function') return Object.groupBy(copies, p => p.place);
  return copies.reduce((groups, p) => {
    (groups[p.place] ??= []).push(p);
    return groups;
  }, Object.create(null));
};
