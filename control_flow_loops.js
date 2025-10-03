// let a = '' + 2 + ' ' + 3;
// console.log(a);

// for (let y = 0; y < 3; y++) {
//     console.log(y + ' ' + 'test');
//   }
  
  
// let test = ''
// for (let x = 0; x < 5; x++) {
//   test += x + ' ';
// }
// console.log(test);
  
// Multiplication table
// let output = ''
// for (let i = 1; i < 11; i++) {
//   output += `${i}: { `
//   for (let j = 1; j < 12; j++) {
//     output += `${i * j}, `;
//   }
//   output += `${i * 12} }`
//   console.log(output);
//   output = ''
// }

let row = '  ';
for (let a = 1; a < 13; a++) {
  row += ` ${a} `;
}
console.log(row);

let display = '';
for (let x = 1; x < 11; x++) {
  display += `${x}| `
  for (let y = 1; y < 13; y++) {
    display += `${x * y}  `;
  }
  console.log(display);
  display = '' 
}

