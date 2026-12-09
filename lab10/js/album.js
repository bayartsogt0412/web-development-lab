import { topThree } from './photoTools.js';

export class Album {
  #photos = [];
  constructor(photos = []) {
    photos.forEach(photo => this.add(photo));
  }
  get size() { return this.#photos.length; }
  get photos() { return structuredClone(this.#photos); }
  find(id) { return structuredClone(this.#photos.find(p => p.id === id)); }
  add(photo) {
    const id = photo.id ?? this.#photos.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    if (!Number.isSafeInteger(id) || id < 1 || this.#photos.some(p => p.id === id)) {
      throw new Error('Зургийн id эерэг бүхэл тоо бөгөөд давхцахгүй байна.');
    }
    const copy = structuredClone({ likes: 0, tags: [], ...photo, id });
    if (!Number.isSafeInteger(copy.likes) || copy.likes < 0 || !Array.isArray(copy.tags)) {
      throw new Error('likes болон tags утгаа шалгана уу.');
    }
    this.#photos.push(copy);
    return id;
  }
  remove(id) {
    const index = this.#photos.findIndex(p => p.id === id);
    if (index < 0) return false;
    this.#photos.splice(index, 1);
    return true;
  }
  like(id) {
    const photo = this.#photos.find(p => p.id === id);
    if (!photo) return false;
    photo.likes++;
    return true;
  }
  toJSON() { return this.photos; }
  static from(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!Array.isArray(data)) throw new TypeError('Зургийн массив шаардлагатай.');
    return new this(data);
  }
}

export class FeaturedAlbum extends Album {
  constructor(photos = []) { super(photos); }
  get featured() { return topThree(this.photos); }
}
