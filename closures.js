import { x, setX } from "./myModule.js"
import { getX } from "./closureCreator.js"
// function makeFunc() {
//   const name = "Daniel";

//   function displayName() {
//     console.log(name);
//   }

//   return displayName;
// }

// const myFunc = makeFunc();
// myFunc();

// function makeAdder(x) {
//   return function (y) {
//     return x + y;
//   };
// }

// const add5 = makeAdder(5);
// console.log(add5(2));

// const add10 = makeAdder(10);
// console.log(add10(13));

// add5 and add10 are both closures. They share the same function body definition, 
// but store different lexical environments. In add5's lexical environment, x is 5, 
// while in the lexical environment for add10, x is 10.


// Practical Closures
// function makeSizer(size) {
//   return () => {
//     document.body.style.fontSize = `${size}px`;
//   }
// }

// const size12 = makeSizer(12);
// const size14 = makeSizer(14);
// const size16 = makeSizer(16);


// document.getElementById('size-12').onclick = size12;
// document.getElementById('size-14').onclick = size14;
// document.getElementById('size-16').onclick = size16;


// Emulating private methods with closures.
// function makeCounter() {
//   let privateCounter = 0;

//   function changeBy(val) {
//     privateCounter += val;
//   }

//   // returning an object
//   return {
//     increment: function() {
//       changeBy(1);
//     },


//     decrement: function() {
//       changeBy(-1);
//     },

//     value: function() {
//       return privateCounter;
//     }
//   }
// }

// const counter1 = makeCounter();
// counter1.increment();
// counter1.increment();
// console.log(counter1.value());

// const counter2 = makeCounter();
// counter2.increment();
// counter2.decrement();
// counter2.decrement();
// console.log(counter2.value());


// Closure scope chain
const e = 10;
function sum(a) {
  return function (b) {
    return function (c) {
      return function (d) {
        return a + b + c + d + e;
      }
    }
  }
}

console.log(sum(1)(3)(3)(4));

function outer() {
  let getY;
  {
    const y = 6;
    getY = () => y;
  }
  console.log(getY());
  console.log(typeof y);
}

outer();
console.log(getX());
setX(20);
console.log(x);

// document.getElementById('email').onfocus = function() {
//   document.getElementById('display').textContent = 'Enter your email'
// }

// function showHelp(help) {
//   document.getElementById('display').textContent = help;
// }

// let someObjects = [
//   {id: "email", help: "Enter your email"}, 
//   {id: "name", help: "Enter your full name"},
//   {id: "age", help: "Your age must be 16 years and above"},
// ]

// for (let item of someObjects) {
//   document.getElementById(item.id).onfocus = () => {
//     showHelp(item.help);
//   };
// }


// Function to check if a number is prime
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

const res = isPrime(15);
console.log(res);



function makeCounter() {
  let count = 0;

  function changeBy(num) {
    count += num;
  }

  return {
    increment() {
      changeBy(1);
    },

    decrement() {
      changeBy(-1);
    },

    getCount() {
      return count;
    }
  }
}

const counter1 = makeCounter();
console.log(counter1.getCount());
counter1.increment();
counter1.increment();
counter1.increment();
console.log(counter1.getCount());
counter1.decrement();
console.log(counter1.getCount());