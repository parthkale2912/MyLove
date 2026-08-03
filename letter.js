const envelope = document.getElementById("envelope");
const popup = document.getElementById("letterPopup");
const close = document.getElementById("closePopup");

envelope.onclick = () => {
    popup.classList.add("show");
};

close.onclick = () => {
    popup.classList.remove("show");
};

popup.onclick = (e) => {
    if (e.target === popup) {
        popup.classList.remove("show");
    }
};