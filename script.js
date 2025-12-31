
const card = document.querySelector(".innerArea");

let isDragging = false;
let startX = 0;
let startY = 0;

/* rotation state */
let rotX = 0;
let rotY = 0;

/* velocity (for smoothness) */
let velX = 0;
let velY = 0;

/* limits */
const MAX_X = 75;
const MIN_X = -75;

/* render loop */
function render() {
    rotY += velX;
    rotX += velY;

    /* clamp X only */
    rotX = Math.max(MIN_X, Math.min(MAX_X, rotX));

    /* apply transform ONCE */
    card.style.transform =
        `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    /* damping */
    velX *= 0.92;
    velY *= 0.92;

    requestAnimationFrame(render);
}
render();

/* ===== MOUSE ===== */
card.addEventListener("mousedown", e => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    card.style.cursor = "grabbing";
});

window.addEventListener("mousemove", e => {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    velX = dx * 0.15;
    velY = -dy * 0.15;

    startX = e.clientX;
    startY = e.clientY;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
    card.style.cursor = "grab";
});

/* ===== TOUCH ===== */
card.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

card.addEventListener("touchmove", e => {
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;

    velX = dx * 0.15;
    velY = -dy * 0.15;

    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

