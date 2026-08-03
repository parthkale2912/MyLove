// Proposal Date: 4 February 2026, 8:30 PM
const startDate = new Date(2026, 1, 4, 20, 30, 0);

function updateTimer() {

    const now = new Date();

    // If current time is before proposal time
    if (now < startDate) {

        document.getElementById("years").textContent = 0;
        document.getElementById("months").textContent = 0;
        document.getElementById("days").textContent = 0;
        document.getElementById("hours").textContent = 0;
        document.getElementById("minutes").textContent = 0;
        document.getElementById("seconds").textContent = 0;

        return;
    }

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();

    // If month not completed yet
    if (
        now.getDate() < startDate.getDate() ||
        (
            now.getDate() === startDate.getDate() &&
            (
                now.getHours() < startDate.getHours() ||
                (
                    now.getHours() === startDate.getHours() &&
                    now.getMinutes() < startDate.getMinutes()
                )
            )
        )
    ) {
        months--;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Last completed month anniversary
    let lastAnniversary = new Date(startDate);
    lastAnniversary.setFullYear(startDate.getFullYear() + years);
    lastAnniversary.setMonth(startDate.getMonth() + months);

    let diff = now - lastAnniversary;

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff %= (1000 * 60 * 60 * 24);

    let hours = Math.floor(diff / (1000 * 60 * 60));
    diff %= (1000 * 60 * 60);

    let minutes = Math.floor(diff / (1000 * 60));
    diff %= (1000 * 60);

    let seconds = Math.floor(diff / 1000);

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);

// Animate Timer Numbers
document.querySelectorAll(".time-box span").forEach(box => {
    box.animate(
        [
            { transform: "scale(1.15)", opacity: 0.6 },
            { transform: "scale(1)", opacity: 1 }
        ],
        {
            duration: 250
        }
    );
});

// Mouse Glow
const glow = document.querySelector(".cursor-glow");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}

// Page Transition
const links = document.querySelectorAll(".page-link");
const transition = document.querySelector(".page-transition");

if (transition) {
    links.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            transition.classList.add("active");

            document.body.classList.add("fade");

            setTimeout(() => {

                window.location = this.href;

            }, 900);

        });

    });
}

// Music Toggle
const music = document.getElementById("backgroundMusic");
const toggle = document.getElementById("musicToggle");

if (music && toggle) {

    toggle.addEventListener("click", () => {

        if (music.paused) {

            music.play();
            toggle.classList.add("playing");
            toggle.innerHTML = "🎶";

        } else {

            music.pause();
            toggle.classList.remove("playing");
            toggle.innerHTML = "🎵";

        }

    });

}