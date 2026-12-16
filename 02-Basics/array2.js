const number =[1,2];
const string = ["hello","world"];
number.push(string);
console.log(number);
console.log(number[2][0]);//accessing the first element of the string array which is at index 2 of the number array

const boolean = [true,false];
const mix= boolean.concat(string);
console.log(mix);

const mixed = [...boolean,...string];//spread operator is used to spread the elements of the boolean and string arrays into a new array called mixed
console.log(mixed);//modern way to concatenate arrays using spread operator
//spraed elements
//modern flexible syntax

console.log(number.flat(Infinity));//flattens the array to a specified depth. Infinity means it will flatten all nested arrays  
console.log(Array.isArray([1,2]));//checks if the element at index 2 of the number array is an array or not. it returns true because it is an array
console.log(Array.from("Hello"));//Array.from() method creates a new, shallow-copied Array instance from an array-like or iterable object. in this case it creates an array from the string "Hello" which is ["H","e","l","l","o"]
console.log(Array.from({name:"Anaya"}));//Array.from() method creates a new, 
//shallow-copied Array instance from an array-like or iterable object.
//  in this case it creates an array from the string "Hello" and an array from the object {name:"Anaya"} which is empty because it is not an array-like or iterable object
const obj = { name: "Anaya", age: 20 };
console.log(Object.keys(obj));//Object.keys() method returns an array of a given object's own enumerable property names, iterated in the same order that a normal loop would. in this case it returns an array of the keys of the object obj which are "name" and "age"
console.log(Object.values(obj));//Object.values() method returns an array of a given object's own enumerable property values, in the same order as that provided by a for...in loop. in this case it returns an array of the values of the object obj which are "Anaya" and 20
console.log(Object.entries(obj));//It returns both keys and values as nested arrays.

let score1=100;
let score2=200;
let score3=300;
console.log(Array.of(score1,score2,score3));//Array.of() method creates a new Array instance with a variable number of arguments, regardless of number or type of the arguments. in this case it creates an array with the values of score1, score2 and score3 which are 100, 200 and 300 respectively

console.log(Array.of(5)); // [5]
console.log(Array(5));    // [empty × 5]
//- Array.of(5) creates an array containing the number 5.
//- Array(5) creates an array with length 5 and empty slots.

/*Array.isArray()	Check array	Boolean
Array.from()	Convert iterable/array-like to array	New array
Object.keys()	Get object keys	Array
Object.values()	Get object values	Array
Object.entries()	Get key-value pairs	Nested array
Array.of()	Create array from arguments	New array*/

let nums = [1, 2, 3];

let result = nums.map(n => n * 2);
console.log(result); // [2, 4, 6]

//reduce() executes a reducer function on each array element and reduces the array to a single accumulated value.
let sum = nums.reduce((acc, curr) => acc + curr, 0);


nums.forEach(n => console.log(n));

let nums1 = [10, 20, 30, 40];

console.log(nums1.filter(n => n > 20)); // [30, 40]
console.log(nums1.find(n => n > 20));   // 30

let nums2= [2, 4, 6, 7];

console.log(nums2.some(n => n % 2 !== 0));  // true
console.log(nums2.every(n => n % 2 === 0)); // false

//- Shallow copy = Nested reference shared.
//- Deep copy = Nested data independently copied.