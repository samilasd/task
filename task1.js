let azaltmaq = document.querySelector(".azaltmaq")
let coxaltmaq = document.querySelector(".coxaltmaq")
let p = document.querySelector(".p1")
let count = 0
let yada = localStorage.getItem("countvalue");

if (yada !== null) {
    p.textContent = yada;
}
azaltmaq.addEventListener("click",()=>{
   count+=-1
   p.innerHTML=count
   localStorage.setItem("countvalue", p.textContent);
})

coxaltmaq.addEventListener("click",()=>{
    count+=1
   p.innerHTML=count
   localStorage.setItem("countvalue", p.textContent);
})
