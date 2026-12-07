let i = 10
console.log(i);


{
    let i = 20;
    // i = 90;
console.log(i);
}
console.log(i);


for(let i =1;i<=3;i++){
    console.log(i);
    
}

for(let i =1;i<=3;i++){
    
    console.log(i);
    
}


//
console.log("Glbal scope");
var name = "Js"
let mode = "online"

const time = 17
console.log(name);
console.log(mode);
console.log(time);


{
   console.log("In the block");
   console.log(name);
console.log(mode);
console.log(time);
    
}


console.log("Block scope");


var x = 10
let y = 20
const id  = 101


console.log(`X: ${x},Y:${y},ID: ${id}`);

{
    var x = 100
    let y =200
    const id = 102
    console.log(`X: ${x},Y:${y},ID: ${id}`);
    var cart = [1,2,3]
    let z = 78
    const car_no = "AP_1234"
    console.log(cart);
    

    console.log(z);
    console.log(car_no);
    
    
}
console.log(`X: ${x},Y:${y},ID: ${id}`);
 console.log(cart);
// console.log(z);
//     console.log(car_no);


function mydata(){
    var nm = "Sumanth"
    let role = "developer"
    const emp_id = 101

    console.log(nm,role,emp_id);
    {
        var a = 10
        let b = 20
        const c = 30
        console.log(a,b,c);
        
    }
    console.log(a);
    // console.log(b);
    // console.log(c);
    
}
mydata()
//  console.log(nm);


console.log("Make sure you alwyas defien the varaible name with a keyword to avoid it become a global value as the below example");

function test(){
    name = "testing"
    console.log(name);
    
}
test()

function newVal()
{
    name = "Newval/updated"
    console.log(name);
    
}
newVal()
console.log(name);
console.log(this.name);







