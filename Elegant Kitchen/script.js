// ==========================
// MENÚ HAMBURGUESA
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// ==========================
// CERRAR MENÚ AL HACER CLIC
// ==========================

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// ==========================
// NAVBAR AL HACER SCROLL
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.background = "rgba(255,255,255,.98)";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";
    } else {
        header.style.background = "rgba(255,255,255,.95)";
        header.style.boxShadow = "none";
    }

});

// ==========================
// ANIMACIÓN AL HACER SCROLL
// ==========================

const elementos = document.querySelectorAll(
".about-card,.item,.service,.review,.stats div,.contact-box"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

elementos.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(40px)";
el.style.transition=".8s";

observer.observe(el);

});

// ==========================
// CONTADORES
// ==========================

const numeros=document.querySelectorAll(".stats h2");

numeros.forEach(numero=>{

const texto=numero.innerText;

const objetivo=parseInt(texto);

let contador=0;

const aumentar=()=>{

contador+=Math.ceil(objetivo/60);

if(contador<objetivo){

if(texto.includes("%")){
numero.innerText=contador+"%";
}else{
numero.innerText=contador+"+";
}

requestAnimationFrame(aumentar);

}else{

numero.innerText=texto;

}

}

aumentar();

});

// ==========================
// FORMULARIO
// ==========================

const formulario=document.querySelector("form");

formulario.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Gracias por solicitar una cotización. Nos comunicaremos contigo muy pronto.");

formulario.reset();

});

// ==========================
// BOTÓN WHATSAPP
// ==========================

const whatsapp=document.createElement("a");

whatsapp.href="https://wa.me/50200000000";

whatsapp.target="_blank";

whatsapp.innerHTML='<i class="fa-brands fa-whatsapp"></i>';

whatsapp.style.position="fixed";
whatsapp.style.bottom="25px";
whatsapp.style.right="25px";
whatsapp.style.width="65px";
whatsapp.style.height="65px";
whatsapp.style.background="#25D366";
whatsapp.style.borderRadius="50%";
whatsapp.style.display="flex";
whatsapp.style.justifyContent="center";
whatsapp.style.alignItems="center";
whatsapp.style.color="white";
whatsapp.style.fontSize="34px";
whatsapp.style.textDecoration="none";
whatsapp.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";
whatsapp.style.zIndex="999";
whatsapp.style.transition=".3s";

whatsapp.onmouseenter=()=>{

whatsapp.style.transform="scale(1.1)";

}

whatsapp.onmouseleave=()=>{

whatsapp.style.transform="scale(1)";

}

document.body.appendChild(whatsapp);