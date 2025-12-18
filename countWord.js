//Pro-5 'countWord'

function countWords(str) {
  return str.split(" ").filter(word => word !== "").length;
}
console.log(countWords('Arohi Chy'));  // 2
