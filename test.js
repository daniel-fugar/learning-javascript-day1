let fruits = ['banana', 'apple', 'strawberry', 'coconut'];

function compareFn(a, b) {
  if (a < b) {
    return -1;
  }
  else if (a > b) {
    return 1;
  }
  else {
    return 0;
  }
}

fruits.sort(compareFn);
console.log(fruits);