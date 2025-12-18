 /*
 git remote add origin https://github.com/kulsumcse/assignmentTwo.git
git branch -M main
git push -u origin main
 */
// pro-1  'CalculateSum'

function calculateSum(num1,num2){
  if(typeof num1 !== 'number' || typeof num2 !== 'number'){
    throw new Error("Both arguments must be numbers");
  }
  return num1 + num2 ; 
}
console.log(calculateSum(5,10));