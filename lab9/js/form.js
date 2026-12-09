const form = document.querySelector('#feedback');
const statusBox = document.querySelector('#status');
const checks = {
  name: validateName,
  email: validateEmail,
  password: validatePassword,
  message: validateMessage
};
const touched = new Set();

function checkField(field) {
  const error = checks[field.name](field.value);
  field.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById(field.name + '-error').textContent = error;
  return !error;
}

function updateCounter() {
  document.getElementById('count').textContent =
    [...form.elements.message.value.trim()].length + ' / 500';
}

for (const name of Object.keys(checks)) {
  const field = form.elements.namedItem(name);
  field.addEventListener('blur', () => {
    touched.add(name);
    checkField(field);
  });
  field.addEventListener('input', () => {
    statusBox.textContent = '';
    if (touched.has(name)) checkField(field);
    if (name === 'message') updateCounter();
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  let firstInvalid = null;
  let errors = 0;
  for (const name of Object.keys(checks)) {
    const field = form.elements.namedItem(name);
    touched.add(name);
    if (!checkField(field)) {
      errors++;
      firstInvalid ??= field;
    }
  }
  if (firstInvalid) {
    statusBox.textContent = errors + ' талбарыг засна уу.';
    firstInvalid.focus();
    return;
  }
  form.elements.namedItem('name').value = form.elements.namedItem('name').value.trim();
  form.elements.message.value = form.elements.message.value.trim();
  updateCounter();
  statusBox.textContent = 'Маягтыг амжилттай шалгалаа.';
});

form.querySelector('button[type="submit"]').disabled = false;
