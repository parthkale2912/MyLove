window.addEventListener("load", () => {

    const music = document.getElementById("bgMusic");

    if (music) {

        music.volume = 0.4;

        // Try to play automatically
        music.play().catch(() => {

            // If browser blocks autoplay,
            // start music after the first click.
            document.addEventListener("click", function startMusic() {

                music.play();
                document.removeEventListener("click", startMusic);

            });

        });

    }

});

document.addEventListener("DOMContentLoaded", function () {

    const photos = document.querySelectorAll(".memory");
const buttons = document.querySelector(".buttons");

let current = 0;

document.addEventListener("click", (e) => {

    // Don't trigger when clicking the buttons
    if (e.target.closest(".glass-btn")) return;

    if (current < photos.length) {

        const photo = photos[current];

        photo.style.opacity = "1";

        photo.animate([
            {
                opacity: 0,
                transform: "scale(.4) rotate(-20deg)"
            },
            {
                opacity: 1,
                transform: "scale(1.08) rotate(3deg)"
            },
            {
                opacity: 1,
                transform: "scale(1)"
            }
        ], {
            duration: 800,
            easing: "ease-out",
            fill: "forwards"
        });

        current++;

        if (current === photos.length) {

            setTimeout(() => {

                buttons.style.opacity = "1";
                buttons.style.pointerEvents = "auto";

                buttons.animate([
                    {
                        opacity: 0,
                        transform: "translateY(40px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ], {
                    duration: 700,
                    fill: "forwards",
                    easing: "ease-out"
                });

            }, 500);
        }
    }
});
const links = document.querySelectorAll(".page-link");

const transition = document.querySelector(".page-transition");

links.forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

transition.classList.add("active");

document.body.classList.add("fade");

setTimeout(()=>{

window.location=this.href;

},900);

});

});
const memories=document.querySelectorAll(".memory img");

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightbox-img");

const closeBtn=document.querySelector(".close-lightbox");

const prev=document.querySelector(".prev");

const next=document.querySelector(".next");

let currentImage=0;

memories.forEach((img,index)=>{

img.addEventListener("click",(e)=>{

e.stopPropagation();

currentImage=index;

showImage();

});

});

function showImage(){

lightbox.classList.add("active");

lightboxImg.src=memories[currentImage].src;

}

closeBtn.addEventListener("click",()=>{

lightbox.classList.remove("active");

});

next.addEventListener("click",()=>{

currentImage++;

if(currentImage>=memories.length)

currentImage=0;

showImage();

});

prev.addEventListener("click",()=>{

currentImage--;

if(currentImage<0)

currentImage=memories.length-1;

showImage();

});

document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("active"))

return;

if(e.key==="ArrowRight") next.click();

if(e.key==="ArrowLeft") prev.click();

if(e.key==="Escape")

lightbox.classList.remove("active");

});

/* Loading Screen */

const loader = document.getElementById("loader");
const heart = document.getElementById("loaderHeart");

if (loader && heart) {

    heart.addEventListener("click", () => {

        loader.style.opacity = "0";

        loader.style.transition = "1s";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    });

}
if (!loader.classList.contains("hide") && loader.style.display !== "none") {
    return;
}


});
const envelope = document.getElementById("envelope");

envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
});