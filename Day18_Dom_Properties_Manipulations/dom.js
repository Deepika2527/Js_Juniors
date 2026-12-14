let figure = document.createElement('figure');
console.log(figure);

let figcap = document.createElement('figcaption')
console.log(figcap);
// console.log(figcap.hasAttribute());
figcap.innerHTML = "My img"

let img = document.createElement('img')
console.log(img);

img.setAttribute('src','https://images.pexels.com/photos/41431407/pexels-photo-41431407.jpeg')
img.setAttribute('alt','image1')
img.setAttribute('width','200px')
img.setAttribute('height','200px')
//append vs appendchild - parent.append('children')

// figure.appendChild(figcap)
figure.append(figcap,img)

console.log(figure);


// document.body.innerHTML = figure
// document.body.innerText = figure
// document.body.textContent = figure
// document.body.innerHTML = figure.innerHTML
document.body.append(figure)
img.setAttribute('id','myImg')
console.log(img);

//hasAttribute()
console.log(img.hasAttribute('src'));
console.log(img.hasAttribute('height'));

//getAttribute
console.log(img.getAttribute('alt'));
//removeAttribte
img.removeAttribute('height')
console.log(img.hasAttribute('height'));

console.log(img);






