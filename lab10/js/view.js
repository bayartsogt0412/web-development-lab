export function makeCard(photo) {
  const card = document.createElement('article');
  card.className = 'card';
  if (photo.src) {
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.name;
    card.append(image);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder';
    placeholder.textContent = 'Зураг оруулаагүй';
    card.append(placeholder);
  }
  const title = document.createElement('h3');
  title.textContent = photo.name;
  const info = document.createElement('p');
  info.textContent = photo.place + ' · ' + photo.date;
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = photo.id;
  button.textContent = '♡ ' + photo.likes;
  button.setAttribute('aria-label', photo.name + ' таалагдлаа. Нийт ' + photo.likes);
  card.append(title, info, button);
  return card;
}
export function renderCards(grid, list) {
  grid.replaceChildren(...list.map(makeCard));
}
