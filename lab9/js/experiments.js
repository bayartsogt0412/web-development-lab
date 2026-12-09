// Console-оос утга ба төрлийг харьцуулна.
const source = '9';
let converted = Number(source);
const decimalSum = 0.1 + 0.2;
const experiments = [
  ['Анхны утга', source],
  ['Number("9")', converted],
  ['String(9)', String(converted)],
  ['Boolean(0)', Boolean(0)],
  ['"9" + 1', source + 1],
  ['9 + 1', converted + 1],
  ['0.1 + 0.2', decimalSum],
  ['0.1 + 0.2 === 0.3', decimalSum === 0.3]
];
console.table(experiments.map(([expression, value]) => ({
  илэрхийлэл: expression, утга: value, төрөл: typeof value
})));

const examples = [
  ['sumTo(10)', sumTo(10)],
  ['factorial(5)', factorial(5)],
  ['isPrime(29)', isPrime(29)],
  ['fizzBuzz(15)', fizzBuzz(15).join(', ')],
  ['countVowels("Өглөө")', countVowels('Өглөө')],
  ['isPalindrome("Хад дах")', isPalindrome('Хад дах')],
  ['maxOf([-8, -3, -12])', maxOf([-8, -3, -12])],
  ['digitSum(-2049)', digitSum(-2049)]
];

function showRows(tableId, rows) {
  const body = document.getElementById(tableId);
  for (const values of rows) {
    const row = body.insertRow();
    for (const value of values) row.insertCell().textContent = String(value);
  }
}
showRows('types', experiments.map(([expression, value]) => [expression, JSON.stringify(value), typeof value]));
showRows('examples', examples);
