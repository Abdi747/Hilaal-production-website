const menu=document.getElementById("menu");
const btn=document.getElementById("menuBtn");

btn.onclick=()=>{

menu.classList.toggle("show");

}

document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

this.reset();

});

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top=window.scrollY;

const offset=section.offsetTop-500;

if(top>offset){

section.style.opacity=1;
section.style.transform="translateY(0px)";

}

});

});

sections.forEach(section=>{

section.style.opacity=0;
section.style.transform="translateY(60px)";
section.style.transition=".8s";

});