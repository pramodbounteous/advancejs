/*********************************
 * WINDOW & DOM
 *********************************/
console.log(window);
console.log(document);

/*********************************
 * DOM MANIPULATION
 *********************************/
let h2 = document.querySelector("h2");
h2.innerText += " from Apna College students";

let boxes = document.querySelectorAll(".box");
boxes[0].innerText = "First Box";
boxes[1].innerText = "Second Box";
boxes[2].innerText = "Third Box";

/*********************************
 * classList
 *********************************/
let para = document.querySelector(".text");
para.classList.add("newStyle");

/*********************************
 * CREATE & INSERT ELEMENT
 *********************************/
let newBtn = document.createElement("button");
newBtn.innerText = "Dynamically Added Button";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";
document.body.prepend(newBtn);

/*********************************
 * EVENTS
 *********************************/
let btn = document.querySelector("#btn");

btn.onclick = (e) => {
  console.log("Button clicked");
  console.log(e.type);
  console.log(e.target);
};

btn.addEventListener("dblclick", () => {
  alert("Button double clicked");
});

/*********************************
 * DARK MODE TOGGLE
 *********************************/
let modeBtn = document.querySelector("#mode");
let currMode = "light";

modeBtn.addEventListener("click", () => {
  if (currMode === "light") {
    currMode = "dark";
    document.body.classList.add("dark");
  } else {
    currMode = "light";
    document.body.classList.remove("dark");
  }
});

/*********************************
 * PROTOTYPES
 *********************************/
const employee = {
  calcTax() {
    console.log("Tax is 10%");
  }
};

const karan = {
  salary: 50000
};

karan.__proto__ = employee;
karan.calcTax();

/*********************************
 * CLASSES & INHERITANCE
 *********************************/
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  viewData() {
    console.log("Viewing website data");
  }
}

class Admin extends User {
  editData() {
    console.log("Editing website data");
  }
}

let user1 = new User("Rahul", "rahul@gmail.com");
let admin1 = new Admin("Admin", "admin@gmail.com");

user1.viewData();
admin1.editData();

/*********************************
 * ERROR HANDLING
 *********************************/
try {
  console.log(a);
} catch (err) {
  console.log("Error handled:", err);
}

/*********************************
 * CALLBACK
 *********************************/
function sum(a, b, callback) {
  callback(a + b);
}

sum(5, 3, (res) => {
  console.log("Sum:", res);
});

/*********************************
 * CALLBACK HELL
 *********************************/
function getData(dataId, nextData) {
  setTimeout(() => {
    console.log("Data", dataId);
    if (nextData) nextData();
  }, 1000);
}

getData(1, () => {
  getData(2, () => {
    getData(3);
  });
});

/*********************************
 * PROMISES
 *********************************/
function getPromiseData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promise resolved");
    }, 1500);
  });
}

getPromiseData()
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

/*********************************
 * ASYNC / AWAIT
 *********************************/
async function fetchData() {
  let result = await getPromiseData();
  console.log("Async/Await:", result);
}

fetchData();

/*********************************
 * IIFE
 *********************************/
(function () {
  console.log("IIFE executed immediately");
})();

/*********************************
 * HOISTING
 *********************************/
console.log(a); // undefined
var a = 10;

// let & const hoisting (TDZ)
// console.log(b); ❌
let b = 20;

/*********************************
 * FUNCTION HOISTING
 *********************************/
hoistedFunc();

function hoistedFunc() {
  console.log("Function hoisted");
}

/*********************************
 * SCOPES
 *********************************/
let globalVar = "Global";

function scopeTest() {
  let functionVar = "Function Scope";
  console.log(globalVar);
  console.log(functionVar);
}

scopeTest();

/*********************************
 * BLOCK SCOPE
 *********************************/
{
  let blockVar = "Block Scope";
  console.log(blockVar);
}

/*********************************
 * SHADOWING
 *********************************/
let x = 100;

{
  let x = 200;
  console.log("Inside block:", x);
}

console.log("Outside block:", x);

/*********************************
 * ILLEGAL SHADOWING (COMMENTED)
 *********************************/
// let y = 10;
// {
//   var y = 20; // ❌ Illegal
// }

/*********************************
 * CLOSURES
 *********************************/
function outer() {
  let msg = "Hello Closure";

  function inner() {
    console.log(msg);
  }

  return inner;
}

let closureFunc = outer();
closureFunc();

/*********************************
 * CLOSURE COUNTER
 *********************************/
function counter() {
  let count = 0;

  return function () {
    count++;
    console.log("Count:", count);
  };
}

let myCounter = counter();
myCounter();
myCounter();
myCounter();

/*********************************
 * CLOSURE + setTimeout
 *********************************/
function delayedMessage() {
  let message = "Displayed after 2 seconds";

  setTimeout(() => {
    console.log(message);
  }, 2000);
}

delayedMessage();

/*********************************
 * var vs let (INTERVIEW CLASSIC)
 *********************************/
for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log("var:", i);
  }, 1000);
}

for (let i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log("let:", i);
  }, 1000);
}
