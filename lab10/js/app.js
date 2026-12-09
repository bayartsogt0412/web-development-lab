import { FeaturedAlbum } from './album.js';
import { searchPhotos, byPlace, newest, places } from './photoTools.js';
import { renderCards } from './view.js';

const seed = [
  ['Уулсын толь','Нуур',9], ['Улаан хавцал','Цөл',5], ['Ойн жим','Ой',7],
  ['Давалгааны хэмнэл','Далай',6], ['Манант хөндий','Уул',3], ['Цаст оргил','Уул',8]
].map(([name, place, likes], i) => ({
  name, place, likes, tags: ['байгаль',place], date: '2026-11-0' + (i + 1), src: 'img/photo' + (i + 1) + '.webp'
}));
const album = new FeaturedAlbum(seed);
const search = document.querySelector('#search');
const place = document.querySelector('#place');
const mode = document.querySelector('#mode');
const grid = document.querySelector('#grid');
const count = document.querySelector('#count');
function currentList() {
  const source = mode.value === 'top' ? album.featured : album.photos;
  const list = searchPhotos(place.value ? byPlace(source, place.value) : source, search.value);
  return mode.value === 'date' ? newest(list) : list;
}
function refresh() {
  const list = currentList();
  renderCards(grid, list);
  count.textContent = list.length ? list.length + ' зураг' : 'Тохирох зураг олдсонгүй.';
}
function updatePlaces() {
  const selected = place.value;
  place.replaceChildren(new Option('Бүх газар',''), ...places(album.photos).map(p => new Option(p,p)));
  place.value = selected;
}
grid.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  album.like(Number(button.dataset.id));
  refresh();
  grid.querySelector('[data-id="' + button.dataset.id + '"]')?.focus({preventScroll:true});
});
search.addEventListener('input',refresh);
place.addEventListener('change',refresh);
mode.addEventListener('change',refresh);
const form = document.querySelector('#add');
const status = document.querySelector('#status');
form.addEventListener('submit', event => {
  event.preventDefault();
  for (const key of ['name','place']) {
    const field = form.elements.namedItem(key);
    const error = validateName(field.value);
    if (error) {
      status.textContent = field.labels[0].textContent + ' — ' + error;
      field.focus();
      return;
    }
  }
  album.add({ name: form.elements.namedItem('name').value.trim(), place:form.elements.place.value.trim(), date:form.elements.date.value });
  form.reset();
  search.value = place.value = '';
  mode.value = 'all';
  updatePlaces();
  refresh();
  status.textContent = 'Цомогт нэмлээ.';
});
updatePlaces();
refresh();
