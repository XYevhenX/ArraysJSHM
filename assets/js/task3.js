////////1
let arr1 = [-1, 5, 0, 9, -10];
let arr1res = arr1.filter((elem) => elem !== 0);
////////2
let arr2 = [99, 5, 0, 9, 30];
let arr2res = arr2.map((elem) => elem / 100);
////////3
arr1.forEach((elem) => console.log(elem ** 3));
////////4
let foundIndex = arr1.findIndex((elem) => elem ** 2 === 100);

if (foundIndex === -1) {
  console.log("There is no such element");
} else {
  arr1.splice(foundIndex, 1);
}
/////////5
console.log(arr2.find((elem) => elem > 50));
