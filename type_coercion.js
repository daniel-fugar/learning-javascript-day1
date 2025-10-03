const arr = [];

if (arr) {
  console.log(true);
}
else {
  console.log(false);
}
// Prints false
// One would except this to return false but javascript said
// no, we will make this true. Had to learn this the hard way, sigh!

if (0 =='0') {
  console.log(true);
}
else console.log(false);