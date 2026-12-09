// Дахин гаргаж зассан гурван жишээ. Өмнөх болон зөв утгыг tests.js шалгана.
export const totalLikes = photos => photos.reduce((total, p) => total + p.likes, 0);
export const hasTag = (photo, tag) => photo.tags.indexOf(tag) !== -1;
export const sortedCopy = photos => [...photos].sort((a, b) => b.likes - a.likes);
