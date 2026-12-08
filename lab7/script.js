const theme = document.querySelector('#theme');
const root = document.documentElement;

// Хэрэглэгчийн сонголт байхгүй бол төхөөрөмжийн горимыг дагана.
function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}
let saved;
try {
  saved = localStorage.getItem('lab6-theme');
} catch {
  // Хадгалах эрх хаалттай байсан ч товч ажиллана.
}
setTheme(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
theme.addEventListener('click', () => {
  setTheme(root.dataset.theme !== 'dark');
  try {
    localStorage.setItem('lab6-theme', root.dataset.theme);
  } catch {
    // Сонголт энэ хуудсанд хүчинтэй үлдэнэ.
  }
});

// Энгийн button нь Enter болон Space товчоор ажиллана.
document.querySelectorAll('.card').forEach(card => {
  const description = document.getElementById(card.getAttribute('aria-describedby'));
  const front = card.querySelector('.card__face--front');
  const back = card.querySelector('.card__face--back');

  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') !== 'true';
    card.setAttribute('aria-pressed', String(flipped));
    front.setAttribute('aria-hidden', String(flipped));
    back.setAttribute('aria-hidden', String(!flipped));
    description.textContent = flipped
      ? back.querySelector('span').textContent
      : front.querySelector('img').alt;
  });
});

// Ангиллаар шүүх
const filters = document.querySelectorAll('.filters__button');
const photos = document.querySelectorAll('.gallery__item');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.textContent.trim();
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    photos.forEach(photo => {
      photo.hidden = category !== 'Бүгд' && photo.dataset.category !== category;
      if (!photo.hidden) count++;
    });
    document.querySelector('[role="status"]').textContent = category + ' — ' + count + ' зураг';
  });
});
