let arr = [12,34,5,6,8]
console.log(arr.slice(1,3));

let str = "Hi, Im learning Js."
console.log("Slice:", str.slice(1,6));
console.log("Substring",str.substring(1,6));

console.log("Slice:", str.slice(1,9));

console.log("Substring:", str.substring(1,9));

console.log("using slice:",     str.slice(4));
console.log("using Substring:", str.substring(4));


console.log("Differce1- using -ve values");
console.log("Slice", str.slice(-1));
console.log("Substring", str.substring(-1));

console.log("Deiffernc 2 - swap");
console.log("Slice:", str.slice(6,1));
console.log("Substring",str.substring(6,1));


console.log(str.length);
console.log("Slice:", str.slice(21));
console.log("Substring",str.substring(21));


let name = "JavaScript ,html ,css, react"
// let new1 = name.split()
// console.log(new1);

// console.log(new1.length);
console.log(name.split(','));
console.log(name.split(""));
console.log(name.split(" "));
console.log(name.split("-"));


let nm = "deepika Vemuri"
console.log(nm.split('e'));
console.log(nm.split('e',3));














