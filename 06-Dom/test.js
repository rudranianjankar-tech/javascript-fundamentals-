//select html elements
const heading = document.getElementById('tittle')
heading.style.color="red";
heading.style.backgroundColor="white";
heading.style.fontSize="30px";
heading.textContent="Javascript is easy to learn"
console.log("js connected")

const p = document.querySelector("p")
p.innerHTML= "<i>hello</i>";


//const change = document.querySelector(".black")
//change.textContent="its just a change dont be so articulate "

//const text = document.querySelector(".black").innerText;
//console.log(text);


const link = document.querySelector("#link");
link.classList.add("active");
console.log(link.className);

console.log(link.getAttribute("href"));
link.setAttribute("target","_blank");
console.log(link.hasAttribute("target"));
link.removeAttribute("target");
console.log(link);

const para = document.createElement("p");
para.textContent="DOM is kinda lengthy"
const container = document.querySelector(".black");
container.prepend(para);

const parent = document.querySelector("#parent");

console.log(parent.children);
console.log(parent.firstElementChild);
console.log(parent.lastElementChild);
console.log(parent.parentElement);

const btn = document.querySelector("#btn");
const message = document.querySelector("#message");

//btn.addEventListener("click",function(event){
  //  console.log(event.currentTarget);
    message.textContent="Button Clicked!";
//});



const list = document.querySelector("#list");

list.addEventListener("click", function(event) {

    if (event.target.tagName === "LI") {

        console.log(event.target.textContent);

    }

});

const input = document.querySelector("#username");
const button = document.querySelector("#btn");
const result = document.querySelector("#result");
button.addEventListener("click",function(){
    result.textContent=input.value;
});