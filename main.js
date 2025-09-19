let btn_menu = document.getElementById("menu-togglee");
let btn_close = document.getElementById("cart_close_nav")
let nav_resp = document.getElementById("nav_resp")
btn_menu.onclick = function(){
nav_resp.style.display="block";
btn_menu.style.display="none";
}
btn_close.onclick = function(){
nav_resp.style.display="none";
btn_menu.style.display="block";
}


let items =document.querySelectorAll(".inp");
items.forEach(item => {
    item.onclick=function(){
        nav_resp.style.display="none";
        btn_menu.style.display="block";

    }
})

let btn_sc = document.getElementById("btn_scr");
window.onscroll = function () {
  if (scrollY >= 400) {
    btn_sc.style.display = "block";
  } else {
    btn_sc.style.display = "none";
  }
};
btn_sc.onclick = function () {
  scroll({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};  

