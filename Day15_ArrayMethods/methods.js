 //CRUD- Create, RETRIVE, Update, Delete



//pop()- Remove the element at the Last,return the element that is poped out, this will modiy the original array


let a = [1,2,3,4,5,6]
console.log(a);
console.log(a.pop());
console.log("After poped", a);


//push - Adds the elemenet at the last, return the length, modify the orginal array

let b = ["a","b","c","d"]
console.log(b);
console.log(b.push("e","f"));
console.log(b);


//undshift- it will add the ele begining,return the length the array,modify the orginal array

let c = [20,30,40,50]
console.log(c);
console.log(c.unshift(0,10));
console.log(c);


//shift-it will remove the ele begining,return the length the array,modify the orginal array

let d = ["js","html","py","recatjs"]
console.log(d);
console.log(d.shift());
console.log(d);


//indcludes - return the output as true or false,dont modify the original array

let e = ["phone","laptop","watch","handbag","laptop"]
console.log(e);
console.log(e.includes("milk"));
console.log(e);
console.log(e.includes("laptop",2));


//indexof- This will return the index value of first ocuurance of the elemet that we are searching, ite return -1 if the ele is not found, it will not modfiy the orginal array

let f = [10,20,30,40,50,60,10,20]
console.log(f);
console.log("Indexof", f.indexOf(20));
console.log(f.indexOf(90));
console.log(f);

console.log(f.lastIndexOf(20));
console.log(f.lastIndexOf(20,3));
console.log(f.lastIndexOf(20,0));


//splice - update,delete,insert the value-
// this will return thr delted value, if there is no deleted value then the array will be empty - it takes 3 paramter (index,deletion(0,1), value to be added).it will update the newarray


let g = [100,200,300,400,500]
console.log(g);
console.log(g.splice(1,0,600));
console.log(g);
console.log(g.splice(1,0,800));
console.log(g);
console.log(g.splice(7,0,1000,600));
console.log(g);
console.log(g.splice(1,1));


//slice

let cousre = ["html","css","js","reactjs","nodejs","py","django"]
let sliced = cousre.slice(1,4)
console.log(sliced);
console.log(cousre);
console.log(cousre.slice(3));
console.log(cousre);

let nested = [1,2,[1,2,3],[6,7,[9,90,[900,[86576,909]]]]]
console.log(nested);

console.log(nested.flat());
console.log(nested);
console.log(nested.flat(Infinity));















































