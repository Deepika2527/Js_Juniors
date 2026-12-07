// function disp(){
//     console.log("hello all welcome to the js class");
    
// }
// disp()

function greet(name,course){
    
    // console.log("Hello", name, "Welcome to ",course,"Class.");
    console.log(`Hello ${name},Welcome to the ${course}  class. `);
    
    

}
greet("Madhav","Js")
greet("Rachel","React")
greet("Test","css")
console.log(greet("DEmo1","python"));



function add(a,b){
    return a+b
}
add(10,0)
console.log(add(10,0));



console.log("--------------------");

let disp = () => "Hello"
console.log(disp())

console.log("Arrow function example 2");
let greeting = ()=> "Good evening"
console.log(greeting());

console.log("Arrow function with parametre");

let no = (n) => n*n
console.log(no(5));
console.log(no(10));

console.log("Arrow function with single parameter doesnt need an ()");

let cube = m => m*m*m
console.log(cube(10))

console.log("Arrow functions with 2 paramters");

let sum = (a,b,c)=> a+b+c
console.log(sum(8,9,10));

console.log("arrow functions with {}- ");

let displayng = (name) => {console.log(name)}
console.log(displayng("Bindu"));

console.log("When we use {} we need to define return explicty else we get undefined");

let display = (name) => {
    console.log("Hello all")
    return name
}
console.log(display("Bindu"));


let testFun = _ =>{
    console.log("hey this is a test function");
    console.log("if no parameter then we can also use _ in the place of ()");
    return "bi"
    
    
}
console.log(testFun());



















