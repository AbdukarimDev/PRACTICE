function findDoublers(str) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] == str[i + 1]) {
      return true;
    }
  }

  return false;
}

console.log(findDoublers("hello")); // true
console.log(findDoublers("world")); // false

// function getReverse(string) {
//let result = "";

//for (let i = string.length - 1; i >= 0; i--) {
// bu yerdagi -t oxirgi harf indeksini oladi/ i-- esa har safar 1 taga kamayadi
// result = result + string[i];
//}

//return result;
//}

//console.log(getReverse("hello"));
