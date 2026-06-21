const incbtn = document.getElementById('incbtn');
const decbtn = document.getElementById('decbtn');
const resbtn = document.getElementById('resbtn');
const counter = document.getElementById('num');
let count=0;


incbtn.onclick = function(){
    count++;
    counter.textContent=count;

}

decbtn.onclick = function(){
    count--;
    counter.textContent=count;
    
}

resbtn.onclick = function(){
    count=0;
    counter.textContent=count;
    
}