//literal
let fruits = ["apple","mango","grapes"]
console.log(fruits);
console.log(fruits.length);
console.log(typeof fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
//add new values into the array
fruits[3] = "chiku"
console.log(fruits[3]);
//update
fruits[2] = "black Grapes"
console.log(fruits);
console.log(fruits[9]);
fruits[9] = "Peach"
console.log(fruits);

//-ve index
console.log(fruits[-1]);

//way 2 - constucor
let names = new Array("Rachel","Madhav")
console.log(names);
console.log(names[0]);
console.log(typeof names);

let no = new Array(3)
console.log(no);
console.log(no.length);



//static way
let data = Array.of(3)
console.log(data);
console.log(data.length);


let course = "Js"
let updated = Array.from(course)
console.log(updated);












