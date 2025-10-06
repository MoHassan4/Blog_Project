const menuicon = document.getElementById("menu_bar");
const menu = document.getElementById("menu-icon");

menuicon?.addEventListener("click", ()=>{
    if(menu?.className==="hidden"){
        menu.classList.remove("hidden");
    }
    else{
        menu.classList.add("hidden");
    }
})