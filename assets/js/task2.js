let arr = [1, 2, 3, 4, 5, 6, 7];
let mul = 1;
let positive = 0;

for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    console.log(arr[i]);
  }
  mul *= arr[i];
  if (arr[i] > 0) {
    positive += 1;
  }
}
console.log('mul :', mul);
console.log('positive :', positive);
