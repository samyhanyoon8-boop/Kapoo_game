const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

let names = [];
let angle = 0;
let spinning = false;

function addName() {
    const input = document.getElementById("nameInput");
    const value = input.value.trim();
    if (!value) return;

    names.push(value);
    input.value = "";
    drawWheel();
}

function drawWheel() {
    const center = canvas.width / 2;
    const radius = center;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (names.length === 0) return;

    const slice = (2 * Math.PI) / names.length;

    names.forEach((name, i) => {
        const start = angle + i * slice;
        const end = start + slice;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.fillStyle = `hsl(${i * 360 / names.length},70%,60%)`;
        ctx.fill();

        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#111";
        ctx.font = "bold 15px Cairo";
        ctx.fillText(name, radius - 15, 5);
        ctx.restore();
    });
}

function spinWheel() {
    if (names.length < 2 || spinning) return;

    spinning = true;
    let speed = Math.random() * 0.5 + 0.4;

    function rotate() {
        angle += speed;
        speed *= 0.97;
        drawWheel();

        if (speed < 0.004) {
            spinning = false;
            showWinner();
            return;
        }
        requestAnimationFrame(rotate);
    }
    rotate();
}

function showWinner() {
    const slice = (2 * Math.PI) / names.length;

    // تصحيح مكان السهم (فوق)
    const fixedAngle = angle + Math.PI / 2;

    const index =
        Math.floor(
            (2 * Math.PI - (fixedAngle % (2 * Math.PI))) / slice
        ) % names.length;

    document.getElementById("result").innerText =
        `🏆 الفائز: ${names[index]}`;
}