//function expression
// my_fun()
let my_fun = function(){
    console.log("this is function expression-Anonymous varaible function");
    
}
my_fun()

let greet = function greeting(name){
    console.log("Hello", name);
    
}
greet("js")

let add = function(a,b){
    return a+b
}
console.log(add(10,20));



console.log("anonyomus function...");

// setTimeout(function(){
//     console.log("Hi Welcome to my website");
    
// },5000)


let clearme = setInterval(function(){
    console.log("Helloo");
    
},2000)

clearInterval(clearme)








