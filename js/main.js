const $title=document.querySelector("h1");
$title.addEventListener("click", (e) => {
    alert("welcome");
});

//다크모드 적용하기
const toggleBtn=document.querySelector("#theme-toggle");
toggleBtn.addEventListener("click", (e) => {
    document.body.classList.toggle("dark");
});
const validation=function(){
    const nameInput=document.querySelector("#name");
    const emailInput=document.querySelector("#email");
    const passwoerdInput=document.querySelector("#password");
}