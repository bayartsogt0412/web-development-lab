const root = document.documentElement;
const bootstrapPage = root.dataset.framework === 'bootstrap';
const theme = document.querySelector('#theme');

function setTheme(dark) {
  if (bootstrapPage) {
    root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
  } else {
    root.classList.toggle('dark', dark);
  }
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}
let saved;
try { saved = localStorage.getItem('lab8-theme'); } catch {}
setTheme(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
theme.addEventListener('click', () => {
  const dark = theme.getAttribute('aria-pressed') !== 'true';
  setTheme(dark);
  try { localStorage.setItem('lab8-theme', dark ? 'dark' : 'light'); } catch {}
});


// Энгийн button нь Enter болон Space товчоор ажиллана.
document.querySelectorAll('.photo').forEach(card => {
  const description = document.getElementById(card.getAttribute('aria-describedby'));
  const front = card.querySelector('.front');
  const back = card.querySelector('.back');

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
const filters = document.querySelectorAll('.filters button');
const photos = document.querySelectorAll('#photos article');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.textContent.trim();
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    photos.forEach(photo => {
      photo.hidden = category !== 'Бүгд' && photo.dataset.category !== category;
      if (!photo.hidden) count++;
    });
    document.querySelector('#count').textContent = category + ' — ' + count + ' зураг';
  });
});

// Маягтыг зөвхөн хөтөч дээр шалгана.
const form = document.querySelector('#vote');
const result = document.querySelector('#result');
const fields = [...form.querySelectorAll('input, select')];
function validate(field) {
  if (field.id === 'name') {
    field.setCustomValidity(field.value.trim().length < 2 ? 'Нэрээ шалгана уу.' : '');
  }
  const valid = field.checkValidity();
  field.setAttribute('aria-invalid', String(!valid));
  document.getElementById(field.id + '-error').hidden = valid;
}
form.addEventListener('input', event => {
  result.textContent = '';
  if (form.classList.contains('was-validated')) validate(event.target);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  form.classList.add('was-validated');
  fields.forEach(validate);
  if (!form.checkValidity()) {
    result.textContent = '';
    form.querySelector(':invalid').focus();
    return;
  }
  result.textContent = 'Маягт зөв бөглөгдлөө. Таны сонголт «' + document.querySelector('#choice').value + '».';
});
