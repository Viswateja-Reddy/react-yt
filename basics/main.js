//default export
var h1=document.createElement('h1');
h1.innerHTML='Hello World';
document.body.appendChild(h1); 

//import and export
import a from './app.js'
//console.log(a);  

import arr from './app.js'
//console.log(arr);

import user from './app.js'
console.log(user);

//named export
import {c,b} from './app.js'
console.log(c);
console.log(b);

import name from './app.js'
//console.log(name);
import {age,array} from './app.js'

import user2 from './test.js'
console.log(name,user2);