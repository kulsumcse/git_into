// pro-2 'isEven'

function isEven(number) {
  if (typeof number !== 'number') {
    throw new Error('Input must be a number');
  }
  return number % 2 === 0;
}
console.log(isEven(4));  //true
console.log(isEven(4.5));  //flase
