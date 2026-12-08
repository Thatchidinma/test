let name = "Chidinma"
let age = 12
const isLoggedIn = false

const user = {
  name: "Chidinma",
  age: 25,
  active: true
};

const fruits = ["apple", "mango", "pawpaw"]

// for (const fruit of fruits) {
//   let article
//   if(fruit.startsWith("a") || fruit.startsWith("e") || fruit.startsWith("i") || fruit.startsWith("o") || fruit.startsWith("u") )
//   {
//     article = "an"
//   }else{
//     article = "a"
//   }

//   console.log("I am " + article + " " + fruit)
// }

// for (const key in user) {
//   console.log(`The value of this key ${key.toUpperCase()} is ${user[key]}`);
// }

const ages = [12, 18, 25, 15, 30];
const adults = ages.filter(age => age >= 18).map(age => age * 2)

const title = document.getElementById("title")
const something = document.getElementById("button") 






something.addEventListener("click", () => {
  title.textContent = "Good Morning"

title.classList.add("open");

something.textContent = "I was clicked"

});