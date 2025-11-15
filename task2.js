let backbtn = document.querySelector(".backBtn")
let googlebtn = document.querySelector(".googleBtn")
let reloadbtn = document.querySelector(".reloadBtn")
let widthbtn = document.querySelector(".widthBtn")
let forwardbtn = document.querySelector(".forwardBtn")

backbtn.addEventListener("click", () => {
    history.back();
});

googlebtn.addEventListener("click", () => {
    window.location.href = "https://www.google.com";
});

reloadbtn.addEventListener("click", () => {
    location.reload();
});

widthbtn.addEventListener("click", () => {
    console.log("Page width:", window.innerWidth);
});

forwardbtn.addEventListener("click", () => {
    history.forward();
});