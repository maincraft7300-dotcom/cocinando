/*==================================================
            ELEGANT KITCHEN
            SCRIPT.JS
==================================================*/

/*==============================
        LOADER
==============================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {
            loader.remove();
        }, 600);
    }

});

/*==============================
        HEADER SCROLL
==============================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("scroll");

    } else {

        header.classList.remove("scroll");

    }

});

/*==============================
        BOTÓN SUBIR
==============================*/

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (!scrollTopBtn) return;

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

if (scrollTopBtn) {

    scrollTopBtn.onclick = () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

}

/*==============================
        MENÚ RESPONSIVE
==============================*/

const menu = document.getElementById("menu");

const nav = document.querySelector(".nav-links");

if(menu){

menu.onclick=()=>{

nav.classList.toggle("active");

}

}

/*==============================
        CERRAR MENÚ
==============================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

link.onclick=()=>{

nav.classList.remove("active");

}

});

/*==============================
        CONTADORES
==============================*/

const counters=document.querySelectorAll(".hero-stats h3");

let started=false;

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero-stats");

if(!hero)return;

const top=hero.offsetTop;

if(window.scrollY>top-500 && !started){

started=true;

counters.forEach(counter=>{

const target=counter.innerText;

const number=parseInt(target);

let count=0;

const speed=number/80;

const update=()=>{

count+=speed;

if(count<number){

counter.innerText=Math.floor(count)+target.replace(number,"");

requestAnimationFrame(update);

}else{

counter.innerText=target;

}

}

update();

});

}

});

/*==============================
        ANIMACIÓN SCROLL
==============================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show-section");

}

});

},{threshold:.15});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden-section");

observer.observe(section);

});
/*=========================================
      FORMULARIO A WHATSAPP
=========================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const telefono = document.getElementById("telefono").value;
        const mensaje = document.getElementById("mensaje").value;

        const texto =
`Hola, me gustaría solicitar una cotización.

👤 Nombre: ${nombre}

📞 Teléfono: ${telefono}

📧 Correo: ${correo}

📝 Proyecto:
${mensaje}`;

        const url = `https://wa.me/50230028553?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");

    });

}