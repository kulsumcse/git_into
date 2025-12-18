//pro-4 'filterOddNumbers'

function filterOddNumbers(numbers){
if(!Array.isArray(numbers)){
throw new Error("Input must be an array of numbers");
}
return numbers.filter(num => typeof num === 'number' && num % 2 !==0);
}
console.log(filterOddNumbers([1, 2, 3, 4, 5]));