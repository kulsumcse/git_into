//pro-3 'findMax'

function findMax(numbers){
  if (!Array. isArray(numbers) || numbers.length === 0){
     throw new Error("Input must be a non-empty array of numbers");
  }
  let max = numbers[0];
  for(let i = 1; i<numbers.length;i++){
    if(numbers[i] > max){
      max = numbers[i];
    }
  }
  return max;
}
console.log(findMax([5,15,17,20])); //20
