let arr = [1,2,3,4,5,6,7];
console.log('arr :', arr );
console.log(`Видалено перший: ${arr.shift()}, Видалено останній: ${arr.pop()}`);
console.log('arr :', arr );
arr.unshift(0);
arr.push(8);
console.log('arr :', arr );

const arr1 = [...arr];
const arr2 = Array.from(arr);
const arr3 = arr.slice();
const arr4 = arr.concat();

const arr5 = structuredClone(arr);

const arr1_3 = arr.slice(0,4);