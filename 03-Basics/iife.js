//iife - immediately invoked function expression
//It is a function that is:created
//Executed immediately

//normally we do this
function hello(){
    console.log("hello guys");
}
hello();//called seperately

//--------

(function (){
    console.log("hello");
}
)();

//first () - converts the function into function expression
//second () - calls (invokes) the function immediately

//JavaScript throws an error because a 
// function declaration cannot be invoked immediately like this.

//this is an arrow function iife
((name) => {
    console.log(`DB CONNECTED TWO ${name}`);
})("hitesh");
//immediately called with ("hitesh")

(function start(){
    console.log("Started");
})();

(function(){
    console.log("Started 2");
})();

(() => {
    console.log("Hello");
})();

((name) => {
    console.log(`Hello ${name}`);
})("Hitesh");

console.log(this);

//Array.forEach((element)=>{
//
//});

const numbers = [2, 3, 4, 5];

numbers.forEach((num) => {
    console.log(num * num);
});
//forEach()- perform an action , does not return new array
//map()- transform elements, return new array
//filter()- Select elements returns a new array containing elements that pass the condition.

const nums = [1,2,3];
const result1 = nums.map(num=>num*2);
console.log(result1);
const result2 = nums.filter(num=> num>=2);
console.log(result2);

