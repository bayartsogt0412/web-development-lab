// Хүчинтэй үед хоосон мөр, бусад үед хэрэглэгчид харуулах тайлбар буцаана.
function validateName(value) {
  const name = value.trim();
  const length = [...name].length;
  if (!length) return 'Нэрээ оруулна уу.';
  if (length < 2 || length > 50) return 'Нэр 2–50 тэмдэгттэй байна.';
  if (/\p{Nd}/u.test(name)) return 'Нэрэнд тоо орсон байна.';
  return '';
}

function validateEmail(value) {
  if (!value) return 'Имэйл хаягаа оруулна уу.';
  if (/\s/u.test(value)) return 'Имэйл хаягт хоосон зай орсон байна.';
  const pattern = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}$/u;
  return pattern.test(value) ? '' : 'Имэйлээ name@example.com хэлбэрээр бичнэ үү.';
}

function validatePassword(value) {
  if ([...value].length < 8) return 'Нууц үг дор хаяж 8 тэмдэгттэй байна.';
  if (/\s/u.test(value)) return 'Нууц үгэнд хоосон зай орсон байна.';
  if (!/(?=\p{L})[\p{Script=Latin}\p{Script=Cyrillic}]/u.test(value) || !/\p{Nd}/u.test(value)) {
    return 'Нууц үгэнд латин эсвэл кирилл үсэг болон тоо оруулна уу.';
  }
  return '';
}

function validateMessage(value) {
  const length = [...value.trim()].length;
  return length >= 10 && length <= 500 ? '' : 'Саналаа 10–500 тэмдэгтээр бичнэ үү.';
}
