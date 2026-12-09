// JS-ийн Number төрөлд яг дүрслэгдэх бүхэл тоог шалгана.
function safeInteger(n) {
  return typeof n === 'number' && n % 1 === 0 && n >= -9007199254740991 && n <= 9007199254740991;
}

function sumTo(n) {
  if (!safeInteger(n) || n < 0) return null;
  // Үржүүлэхээс өмнө тэгш үржигдэхүүнийг хоёр хуваана.
  const sum = n % 2 === 0 ? (n / 2) * (n + 1) : n * ((n + 1) / 2);
  return safeInteger(sum) ? sum : null;
}

function factorial(n) {
  if (!safeInteger(n) || n < 0) return null;
  let product = 1;
  for (let i = 2; i <= n; i++) {
    product *= i;
    if (!safeInteger(product)) return null;
  }
  return product;
}

function isPrime(n) {
  if (!safeInteger(n) || n < 2) return false;
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
}

function fizzBuzz(n) {
  if (!safeInteger(n) || n < 0) return null;
  const result = [];
  for (let i = 1; i <= n; i++) {
    let word = '';
    if (i % 3 === 0) word += 'Fizz';
    if (i % 5 === 0) word += 'Buzz';
    result[result.length] = word || i;
  }
  return result;
}

function countVowels(text) {
  const vowels = 'aeiouAEIOUаэиоуөүяеёюыйАЭИОУӨҮЯЕЁЮЫЙ';
  let count = 0;
  for (const letter of text) {
    for (const vowel of vowels) {
      if (letter === vowel) {
        count++;
        break;
      }
    }
  }
  return count;
}

// Монгол, англи үсгийн том жижиг хэлбэрийг ижил гэж үзнэ.
function lowerLetter(letter) {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZАБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ';
  const lower = 'abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмноөпрстуүфхцчшщъыьэюя';
  for (let i = 0; i < upper.length; i++) {
    if (letter === upper[i]) return lower[i];
  }
  return letter;
}

function isPalindrome(text) {
  const letters = [];
  for (const letter of text) {
    if (letter !== ' ' && letter !== '\t' && letter !== '\n' && letter !== '\r') {
      letters[letters.length] = lowerLetter(letter);
    }
  }
  let right = letters.length - 1;
  for (let left = 0; left < right; left++, right--) {
    if (letters[left] !== letters[right]) return false;
  }
  return true;
}

function maxOf(numbers) {
  if (numbers.length === 0) return null;
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) largest = numbers[i];
  }
  return largest;
}

function digitSum(n) {
  if (!safeInteger(n)) return null;
  let rest = n < 0 ? -n : n;
  let total = 0;
  while (rest > 0) {
    const digit = rest % 10;
    total += digit;
    rest = (rest - digit) / 10;
  }
  return total;
}
