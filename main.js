'use strict';

console.log('--- 1. Типи значень ---');

const age = 25;
const userName = 'Олена';
const isActive = true;
const tags = ['js', 'node', 'es2020'];
const user = { name: 'Олена', age: 25, role: 'student' };

console.log('age:', age, '| typeof:', typeof age);
console.log('userName:', userName, '| typeof:', typeof userName);
console.log('isActive:', isActive, '| typeof:', typeof isActive);
console.log('tags:', tags, '| typeof:', typeof tags, '| Array.isArray:', Array.isArray(tags));
console.log('user:', user, '| typeof:', typeof user);

console.log('\n--- 2. Переприсвоєння та мутація ---');

let counter = 1;
console.log('До переприсвоєння: counter =', counter);
counter = 2;
console.log('Після переприсвоєння: counter =', counter);

const profile = { name: 'Олена', score: 10 };
console.log('До мутації: profile.score =', profile.score);
profile.score = 20;
console.log('Після мутації: profile.score =', profile.score);

try {
  profile = { name: 'Інша', score: 0 };
} catch (error) {
  console.log('Переприсвоєння const заборонене:', error.name);
}

console.log('\n--- 3. toFixed(2) ---');

const price = 19.5;
const formattedPrice = price.toFixed(2);
console.log('Результат:', formattedPrice);
console.log('Тип результату:', typeof formattedPrice);

console.log('\n--- 4. NaN ---');

const invalidNumber = Number('abc');
console.log('Number("abc") =', invalidNumber);
console.log('Number.isNaN(invalidNumber) =', Number.isNaN(invalidNumber));

try {
  const mixed = 1 + 1n;
  console.log('Не буде виведено:', mixed);
} catch (error) {
  console.log('Number + BigInt ->', error.name);
}

console.log('\n--- 5. BigInt ---');

const big = 123n;
const bigPlusOne = big + 1n;
console.log('Початкове значення:', big);
console.log('Результат big + 1n:', bigPlusOne);
console.log('Дорівнює 124n:', bigPlusOne === 124n);
console.log('typeof:', typeof bigPlusOne);
