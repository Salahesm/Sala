document.addEventListener("DOMContentLoaded",function(){
  const nav=document.querySelector(".primary-nav");
  const toggle=document.querySelector(".nav-toggle");
  if(!nav||!toggle)return;
  toggle.addEventListener("click",function(){
    const open=nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.textContent=open?"Close menu":"Menu";
  });
});