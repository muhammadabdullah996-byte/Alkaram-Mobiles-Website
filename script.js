// Loader

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.6s";

});

// Sticky Header

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.background = "rgba(0,0,0,.8)";

    }

    else {

        header.style.background = "rgba(0,0,0,.4)";

    }

});
/*=========================================================
            BACK TO TOP BUTTON
=========================================================*/

const topBtn = document.getElementById("top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "flex";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function (e) {

    e.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=========================================================
            FAQ ACCORDION
=========================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const answer = item.querySelector("p");

    answer.style.display = "none";

    item.addEventListener("click", () => {

        const opened = answer.style.display === "block";

        document.querySelectorAll(".faq-item p").forEach((p) => {

            p.style.display = "none";

        });

        if (!opened) {

            answer.style.display = "block";

        }

    });

});


/*=========================================================
            NEWSLETTER FORM
=========================================================*/

const newsletterForm = document.querySelector("#newsletter form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = newsletterForm.querySelector("input");

        if (email.value.trim() === "") {

            alert("Please enter your email.");

            return;

        }

        alert("Thank you for subscribing!");

        email.value = "";

    });

}


/*=========================================================
            CONTACT FORM
=========================================================*/

const contactForm = document.querySelector("#contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach((input) => {

            if (input.value.trim() === "") {

                valid = false;

            }

        });

        if (!valid) {

            alert("Please fill all fields.");

            return;

        }

        alert("Message sent successfully!");

        contactForm.reset();

    });

}


/*=========================================================
            BUTTON HOVER EFFECT
=========================================================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});


/*=========================================================
            PRODUCT CARD EFFECT
=========================================================*/

const cards = document.querySelectorAll(".product-card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


/*=========================================================
            MOBILE CARD EFFECT
=========================================================*/

const mobiles = document.querySelectorAll(".mobile-card");

mobiles.forEach((mobile) => {

    mobile.addEventListener("mouseenter", () => {

        mobile.style.transform = "scale(1.03)";

    });

    mobile.addEventListener("mouseleave", () => {

        mobile.style.transform = "scale(1)";

    });

});


/*=========================================================
            CATEGORY EFFECT
=========================================================*/

const categories = document.querySelectorAll(".category");

categories.forEach((cat) => {

    cat.addEventListener("mouseenter", () => {

        cat.style.transform = "translateY(-10px)";

    });

    cat.addEventListener("mouseleave", () => {

        cat.style.transform = "translateY(0px)";

    });

});


/*=========================================================
            CONSOLE MESSAGE
=========================================================*/

console.log("Alkaram Mobiles Website Loaded Successfully.");
/*=========================================================
                SEARCH POPUP
=========================================================*/

const searchPopup = document.getElementById("search-popup");

const searchBtn = document.getElementById("search-btn");

const closeSearch = document.getElementById("close-search");

if(searchBtn){

    searchBtn.addEventListener("click",()=>{

        searchPopup.style.display="flex";

    });

}

if(closeSearch){

    closeSearch.addEventListener("click",()=>{

        searchPopup.style.display="none";

    });

}


/*=========================================================
                LOGIN MODAL
=========================================================*/

const loginModal=document.getElementById("login-modal");

const loginBtn=document.getElementById("login-btn");

const closeLogin=document.getElementById("close-login");

if(loginBtn){

loginBtn.onclick=function(){

loginModal.style.display="flex";

}

}

if(closeLogin){

closeLogin.onclick=function(){

loginModal.style.display="none";

}

}

window.onclick=function(e){

if(e.target==loginModal){

loginModal.style.display="none";

}

}


/*=========================================================
                CART SIDEBAR
=========================================================*/

const cart=document.getElementById("cart-sidebar");

const cartBtn=document.getElementById("cart-btn");

const closeCart=document.getElementById("close-cart");

if(cartBtn){

cartBtn.onclick=function(){

cart.style.right="0";

}

}

if(closeCart){

closeCart.onclick=function(){

cart.style.right="-400px";

}

}


/*=========================================================
                WISHLIST SIDEBAR
=========================================================*/

const wishlist=document.getElementById("wishlist-sidebar");

const wishBtn=document.getElementById("wishlist-btn");

const closeWish=document.getElementById("close-wishlist");

if(wishBtn){

wishBtn.onclick=function(){

wishlist.style.right="0";

}

}

if(closeWish){

closeWish.onclick=function(){

wishlist.style.right="-400px";

}

}


/*=========================================================
                QUICK VIEW
=========================================================*/

const quickView=document.getElementById("quick-view");

const quickBtns=document.querySelectorAll(".quick-view-btn");

const closeQuick=document.getElementById("close-quick");

quickBtns.forEach(function(btn){

btn.onclick=function(){

quickView.style.display="flex";

}

});

if(closeQuick){

closeQuick.onclick=function(){

quickView.style.display="none";

}

}


/*=========================================================
                COUNTER ANIMATION
=========================================================*/

const counters=document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

let start=0;

const target=parseInt(counter.innerText);

const speed=50;

function update(){

if(start<target){

start+=Math.ceil(target/speed);

counter.innerText=start+"+";

setTimeout(update,40);

}

else{

counter.innerText=target+"+";

}

}

update();

});


/*=========================================================
                SCROLL REVEAL
=========================================================*/

const reveal=document.querySelectorAll("section");

function revealSection(){

const trigger=window.innerHeight*0.85;

reveal.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<trigger){

sec.style.opacity="1";

sec.style.transform="translateY(0px)";

}

});

}

reveal.forEach(sec=>{

sec.style.opacity="0";

sec.style.transform="translateY(80px)";

sec.style.transition="1s";

});

window.addEventListener("scroll",revealSection);

revealSection();


/*=========================================================
                GALLERY EFFECT
=========================================================*/

const gallery=document.querySelectorAll(".gallery-grid img");

gallery.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


/*=========================================================
                PRELOADER TEXT EFFECT
=========================================================*/

const loaderText=document.querySelector("#loader h2");

if(loaderText){

let dots=0;

setInterval(()=>{

dots++;

if(dots>3) dots=0;

loaderText.innerHTML="Alkaram Mobiles"+".".repeat(dots);

},500);

}


/*=========================================================
                COPYRIGHT YEAR
=========================================================*/

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}


/*=========================================================
                WEBSITE READY
=========================================================*/

console.log("Premium Website Ready");
/*=========================================================
            SMOOTH NAVIGATION
=========================================================*/

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        const href = this.getAttribute("href");

        if(href.startsWith("#")){

            e.preventDefault();

            const section = document.querySelector(href);

            if(section){

                section.scrollIntoView({

                    behavior:"smooth"

                });

            }

        }

    });

});


/*=========================================================
            ACTIVE NAVBAR
=========================================================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active");

        }

    });

});


/*=========================================================
            PRODUCT IMAGE ZOOM
=========================================================*/

const productImages = document.querySelectorAll(".product-card img");

productImages.forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.12) rotate(-3deg)";

        img.style.transition=".5s";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1) rotate(0deg)";

    });

});


/*=========================================================
            GALLERY LIGHTBOX
=========================================================*/

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.style.position = "fixed";

lightbox.style.top = "0";

lightbox.style.left = "0";

lightbox.style.width = "100%";

lightbox.style.height = "100%";

lightbox.style.background = "rgba(0,0,0,.95)";

lightbox.style.display = "none";

lightbox.style.justifyContent = "center";

lightbox.style.alignItems = "center";

lightbox.style.zIndex = "99999";

document.body.appendChild(lightbox);

const lightboxImg = document.createElement("img");

lightboxImg.style.maxWidth = "90%";

lightboxImg.style.maxHeight = "90%";

lightboxImg.style.borderRadius = "20px";

lightbox.appendChild(lightboxImg);

galleryImages.forEach(image=>{

    image.onclick=function(){

        lightbox.style.display="flex";

        lightboxImg.src=this.src;

    }

});

lightbox.onclick=function(){

    lightbox.style.display="none";

}


/*=========================================================
            STAT COUNTER ON SCROLL
=========================================================*/

let counterStarted = false;

window.addEventListener("scroll",()=>{

const stats=document.querySelector("#statistics");

if(!stats) return;

const position=stats.getBoundingClientRect().top;

if(position<window.innerHeight && !counterStarted){

counterStarted=true;

document.querySelectorAll(".stat-box h2").forEach(counter=>{

let value=parseInt(counter.innerText);

let count=0;

let speed=Math.ceil(value/80);

const interval=setInterval(()=>{

count+=speed;

if(count>=value){

counter.innerText=value+"+";

clearInterval(interval);

}else{

counter.innerText=count+"+";

}

},30);

});

}

});


/*=========================================================
            BUTTON RIPPLE EFFECT
=========================================================*/

const allButtons=document.querySelectorAll("button,.btn");

allButtons.forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.style.position="absolute";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,255,255,.4)";

ripple.style.transform="scale(0)";

ripple.style.animation="ripple .6s linear";

ripple.style.pointerEvents="none";

this.style.position="relative";

this.style.overflow="hidden";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*=========================================================
            PAGE LOADED
=========================================================*/

window.addEventListener("load",()=>{

console.log("Alkaram Mobiles Premium Website Loaded Successfully");

});
/*=========================================================
                HERO TYPEWRITER EFFECT
=========================================================*/

const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

const originalText = heroTitle.textContent;

heroTitle.textContent = "";

let index = 0;

function typeWriter(){

if(index < originalText.length){

heroTitle.textContent += originalText.charAt(index);

index++;

setTimeout(typeWriter,80);

}

}

setTimeout(typeWriter,800);

}


/*=========================================================
                SCROLL PROGRESS BAR
=========================================================*/

const progressBar = document.createElement("div");

progressBar.id = "progress-bar";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

const totalHeight = document.body.scrollHeight - window.innerHeight;

const progress = (window.pageYOffset / totalHeight) * 100;

progressBar.style.width = progress + "%";

});


/*=========================================================
                CURSOR GLOW
=========================================================*/

const cursor = document.createElement("div");

cursor.id = "cursor-glow";

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

cursor.style.left = e.clientX + "px";

cursor.style.top = e.clientY + "px";

});


/*=========================================================
                FLOATING PARTICLES
=========================================================*/

for(let i=0;i<20;i++){

const particle=document.createElement("span");

particle.className="particle";

particle.style.left=Math.random()*100+"%";

particle.style.animationDuration=(5+Math.random()*10)+"s";

particle.style.animationDelay=Math.random()*5+"s";

document.body.appendChild(particle);

}


/*=========================================================
                IMAGE PARALLAX
=========================================================*/

window.addEventListener("scroll",()=>{

const images=document.querySelectorAll(".product-card img");

images.forEach(img=>{

const speed=window.pageYOffset*0.03;

img.style.transform="translateY("+speed+"px)";

});

});


/*=========================================================
                SECTION FADE-IN
=========================================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show-section");

}

});

},{
threshold:0.2
});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});


/*=========================================================
                RANDOM OFFER POPUP
=========================================================*/

setTimeout(()=>{

const offer=document.createElement("div");

offer.id="offer-popup";

offer.innerHTML=`

<div class="offer-box">

<h2>🎉 Special Offer</h2>

<p>Get 15% OFF on selected smartphones today.</p>

<button id="close-offer">

Close

</button>

</div>

`;

document.body.appendChild(offer);

document.getElementById("close-offer").onclick=function(){

offer.remove();

};

},10000);


/*=========================================================
                DISABLE RIGHT CLICK
=========================================================*/

document.addEventListener("contextmenu",function(e){

e.preventDefault();

});


/*=========================================================
                SHORTCUT KEYS
=========================================================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

const popup=document.getElementById("offer-popup");

if(popup){

popup.remove();

}

}

});


/*=========================================================
                WEBSITE READY
=========================================================*/

console.log("%cAlkaram Mobiles Premium Website","color:#00bfff;font-size:22px;font-weight:bold;");

console.log("%cDesigned By ChatGPT","color:white;font-size:14px;");