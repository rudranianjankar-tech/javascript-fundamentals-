//scope define as where can a variable be used 
//global scope- can be used anywhere
//block scope  - can be used inside {}

//global scope
let a = 300;
//Since it's outside any {}, it is global.
//You can use a anywhere.

//block scope - if,for,while,{} etc
//let and const are block scoped
if (true) {
    let a = 10;
    const b = 20;
    //console.log("INNER",a);
}
//a = 10 , b= 20 exists only inside the if block
console.log(a);
if (true) {
    var x=10;
}
console.log(x); // x is accessible here because var is function-scoped, not block-scoped


//Because outside the block, 
// JavaScript uses the global a, not the inner one.
//console.log(b);//Because b exists only inside {}.

//function scope - can be used inside function
function myFunction() {
    let c = 50;
    console.log(c);
};
myFunction();


//nested scope - function inside function
function one(){
    const username ="john";
    function two(){
        const password = "123";
        console.log(username);
        console.log(password);
    }
    //console.log(password);
     // password is not accessible here, it exists only inside function two
     //two()

}
one()
//Child can access parent variables, but parent cannot access child variables.
//This is also the foundation of lexical scope

if(true){
    const username = "john";
    if(username === "john"){
        const password = "123";
        console.log(username + " " + password);
}
//console.log(password); // password is not accessible here, it exists only inside the inner if block
}

//-------------
//hoisting -Hoisting means JavaScript processes declarations before executing the code.

//1- function declaration hoisting - Because function declarations can be called before their declaration in the same scope.

function addone(num){
    return num + 1;
}
addone(5);

//2- function expression hoisting
//Because const and let variables cannot be accessed before initialization.

const addTwo = function(num){
    return num + 2
}
addTwo(5);

//closure - function inside function can access outer function variables

//Because let and const are hoisted but remain inaccessible in the Temporal Dead Zone (TDZ) until initialization.
//TDZ means the time between entering a scope and the point where a let or const variable is initialized.