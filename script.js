// =======================
// Завдання 1
// Унікальні елементи масиву
// =======================

function unique(arr) {

  let result = [];

  for (let item of arr) {

    if (!result.includes(item)) {
      result.push(item);
    }
  }

  return result;
}

let strings = ["кришна", "кришна", "харе", "харе",
  "харе", "харе", "кришна", "кришна", ":-O"
];

alert(unique(strings));


// =======================
// Завдання 2
// Відфільтрувати анаграми
// =======================

function aclean(arr) {

  let map = new Map();

  for (let word of arr) {

    let sorted = word
      .toLowerCase()
      .split("")
      .sort()
      .join("");

    map.set(sorted, word);
  }

  return Array.from(map.values());
}

let words = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

alert(aclean(words));


// =======================
// Завдання 3
// Підрахунок входжень елементів
// =======================

function countElements(arr) {

  let map = new Map();

  for (let item of arr) {

    if (map.has(item)) {
      map.set(item, map.get(item) + 1);
    } else {
      map.set(item, 1);
    }
  }

  return map;
}

let numbers = [1, 2, 2, 3, 3, 3, 4];

console.log(countElements(numbers));


// =======================
// Завдання 4
// Перевірка на унікальність
// =======================

function isUnique(arr) {

  let uniqueValues = new Set(arr);

  return uniqueValues.size === arr.length;
}

alert(isUnique([1, 2, 3, 4]));
alert(isUnique([1, 2, 2, 4]));