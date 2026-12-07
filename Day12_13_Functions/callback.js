//callbackfunction -The function that is passed as an argument to another funrtion is called call back
//highOrder - When a function accepts another function as a parameter is called Highorder


function disply(callbck){
    console.log("this is normal function",callbck);
    

}
disply("HI")


function disp(callback){
    console.log("this is called Highorder Function");
    callback()
    
}
function greet(){
    console.log("This is a callback function");
    
}
disp(greet)


function test(nm,callback){
    console.log("Hi how are you", nm);
    callback()
    
}
function testing(){
    console.log("Im callback testing");
    
}
test("Abc", testing)



console.log("callback wth return");


function add(a,b,dummy){
    return dummy(a,b)
}
function cal(x,y){
    let add = x+y
    let mul = x * y
    return [add , mul]

}
console.log(add(10,10,cal));




console.log("IIFE exmpale");
(function(){
    console.log("HI im IIFE/SelfInvoking Function");
    
}
)
();

(function name(){
    console.log("this is name");
    
}
)();



function name(){
    console.log("This is also name function");
    
}
name()



// function test(){
//     log("this is test function");
// }
// test()


console.log("Impure function example");
function maths(){
    let res = Math.random() *10000
    console.log(res);
}
maths()
maths()

let a = 10
function add1(){
    a = a + 10
    console.log(a);
}
add1()