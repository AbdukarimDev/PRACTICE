function getReverse(string) {
  let result = "";

  for (let i = string.length - 1; i >= 0; i--) {
    // bu yerdagi -t oxirgi harf indeksini oladi/ i-- esa har safar 1 taga kamayadi
    result = result + string[i];
  }

  return result;
}

console.log(getReverse("hello"));
