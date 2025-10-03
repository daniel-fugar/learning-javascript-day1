// 'use strict'

// let cup = {
//   color: "lightblue",
//   weight: 20,
//   material: 'ceramic',
//   holdCoffee: () => {
//     return "I am holding coffee";
//   }
// }

// console.log(cup.color);
// console.log(cup.holdCoffee());
// console.log(cup.weight + 'kg');

// const {color, weight, holdCoffee} = cup;
// console.log(color);
// console.log(weight);
// console.log(holdCoffee());

// const arr = [1, 2, 3, 4];
// const [a, b, c] = arr;
// console.log(a);
// const res = arr.reduce((accumulator, currentValue, currentIndex) => {
//   // console.log(currentIndex);
//   console.log(accumulator, currentValue);
//   return accumulator + currentValue;
// })

// console.log(res);
// const mapArr = [1, 4, 9, 16];
// const squared = mapArr.map((x) => x**2);
// console.log(squared);

// function calculator(callback) {
//   return callback;
// }

// function multiply(x, y) {
//   return x * y;
// }

// const ans = calculator(multiply(3, 4))

// console.log(ans);

// const arr = [2, 3, 7, 1];
// const res = arr.filter((x) => {
//   return x > 2;
// })
// console.log(res);



// let arr = [1, 28, 3, 4];

// let sum = arr.reduce((acc, curr) => acc + curr);

// let max = arr.reduce((acc, curr) => {
//   if (curr > acc) {
//     return curr
//   }
//   return acc
// });

// let min = arr.reduce((acc, curr) => {
//   if (curr < acc) {
//     return curr;
//   }
//   return acc;
// })

// console.log(sum);
// console.log(max);
// console.log(min);

// Mini Project
let people = [
  { name: "Grace", age: 23, favouriteLanguage: "JavaScript" },
  { name: "Brian", age: 23, favouriteLanguage: "JavaScript" },
  { name: "James", age: 21, favouriteLanguage: "Python" },
  { name: "Alice", age: 22, favouriteLanguage: "Python" },
  { name: "Elena", age: 19, favouriteLanguage: "JavaScript" },
  { name: "David", age: 31, favouriteLanguage: "JavaScript" },
  { name: "Cynthia", age: 29, favouriteLanguage: "C++" },
  { name: "Isabella", age: 28, favouriteLanguage: "Rust" },
  { name: "Henry", age: 34, favouriteLanguage: "Go" },
  { name: "Felix", age: 27, favouriteLanguage: "Go" },
];


function findOldest(arr) {
  let oldest = arr.reduce((acc, curr) => {
    if (acc.age > curr.age) {
      return acc;
    }
    return curr;
  })

  return oldest
}

function findYoungest(arr) {
  let youngest = arr.reduce((acc, curr) => {
    if (acc.age < curr.age) {
      return acc;
    }
    return curr;
  })

  return youngest;
}

console.log(findYoungest(people));


function groupByFavLang(arr, lang) {
  let group = arr.filter((x) => {
    return x.favouriteLanguage.toLowerCase() === `${lang.toLowerCase()}`;
  })
  return group;
}

let groupRes = groupByFavLang(people, 'TypeScript');
console.log("groupRes", groupRes);

function calcAverageAge(arr) {
  let total = 0;
  for (let person of people) {
    total += person.age;
  }

  return total/2;
}

console.log(calcAverageAge(people));

function compareFn(a, b) {
  if (a.favouriteLanguage < b.favouriteLanguage) {
    return -1;
  }
  else if (a.favouriteLanguage > b.favouriteLanguage) {
    return 1;
  }
  else {
    if (a.age < b.age) {
      return -1;
    }
    else if (a.age > b.age) {
      return 1;
    }
    else {
      if (a.name < b.name) {
        return -1;
      }
      else if (a.name > b.name) {
        return 1
      }
      else {
        return 0;
      }
    }
  }
}

function sortMultiple(arr) {
  return arr.sort(compareFn);
}


// console.log(sortMultiple(people));


let message = `Data Analysis Menu\n
1. Find oldest.\n
2. Find youngest.\n
3. Group by favourite language.\n
4. Calculate average age.\n
5. Sort by multiple fields(language -> age -> name)`

alert(message);
let choice = prompt('Enter your choice(1-5)');
switch (+choice) {
  case 1: {
    let oldest = findOldest(people);
    alert(`
      Name: ${oldest.name}\n
      Age: ${oldest.age}\n
      Favourite language: ${oldest.favouriteLanguage}\n
      `);
    console.log(findOldest(people));
    break;
  }

  case 2: {
    let youngest = findYoungest(people);
    alert(`
      Name: ${youngest.name}
      Age: ${youngest.age}
      Favourite language: ${youngest.favouriteLanguage}
      `);
    console.log(findYoungest(people));
    break;
  }

  case 3: {
    let langPref = prompt('Enter your favourite language');
    let favLang = groupByFavLang(people, langPref);
    let output = '';
    for (let person of favLang) {
      output += `${person.name}, ${person.age}\n`
    }
    alert(output);
    console.log(groupByFavLang(people, langPref));
    break;

  }

  case 4: {
    let avgAge = calcAverageAge(people);
    alert(`Average age: ${avgAge} years`)
    console.log(calcAverageAge(people));
    break;
  }

  case 5: {
    let sortedPeople = sortMultiple(people);
    let output = '';
    for (let person of sortedPeople) {
      output += `${person.name}, ${person.age}, ${person.favouriteLanguage}\n`
    }
    alert(output);
    console.log(sortMultiple(people));
    break;
  }

  default:
    alert("Enter a number between 1 and 5.\nRefresh your browser to restart the process.");
}



/* After the meeting;
1. Test weird JS - Pending
2. Sort by multiple functions. - Completed
3. Add a small menu system. - Completed
*/

