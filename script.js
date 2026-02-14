const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const buttonGroup = document.querySelector('.button-group');
const valentineAsk = document.getElementById('valentine-ask');
const letterContent = document.getElementById('letter-content');
const confettiCanvas = document.getElementById('confetti-canvas');

let noClickCount = 0;
let yesScale = 1.15;

function getNoButtonPosition() {
    const rect = noBtn.getBoundingClientRect();
    const padding = Math.min(20, window.innerWidth * 0.04);
    const maxX = Math.max(0, window.innerWidth - rect.width - padding);
    const maxY = Math.max(0, window.innerHeight - rect.height - padding);
    return {
        newX: padding + Math.random() * maxX,
        newY: padding + Math.random() * maxY,
    };
}

// No button runs away on hover (after first no click)
noBtn.addEventListener('mouseenter', () => {
    if (noClickCount === 0) return;
    const { newX, newY } = getNoButtonPosition();
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

// Move the No button when clicked, and grow Yes
noBtn.addEventListener('click', () => {
    noClickCount++;
    buttonGroup.classList.add('yes-highlight');
    yesBtn.style.transform = `scale(${yesScale})`;
    yesScale += 0.15;

    const { newX, newY } = getNoButtonPosition();

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
    noBtn.style.transition = 'left 0.25s ease-out, top 0.25s ease-out';
});

// Yes button - show confetti and letter
yesBtn.addEventListener('click', () => {
    // Trigger confetti
    launchConfetti();

    // Hide ask, show letter
    valentineAsk.classList.add('hidden');
    letterContent.classList.remove('hidden');
});

function launchConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ['#c41e3a', '#e8a0b5', '#b8860b', '#fff8f0', '#8b1538'];
    const confettiCount = 80;
    const confetti = [];

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * confettiCanvas.width,
            y: confettiCanvas.height + 10,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4,
            speedY: -(Math.random() * 8 + 6),
            speedX: (Math.random() - 0.5) * 4,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
        });
    }

    let frameCount = 0;
    const maxFrames = 240; // ~4 seconds

    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        frameCount++;

        confetti.forEach((c) => {
            c.x += c.speedX;
            c.y += c.speedY;
            c.speedY += 0.25;
            c.rotation += c.rotationSpeed;

            if (c.y < confettiCanvas.height + 50 && c.y > -50) {
                ctx.save();
                ctx.translate(c.x, c.y);
                ctx.rotate((c.rotation * Math.PI) / 180);
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
                ctx.restore();
            }
        });

        if (frameCount < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    animate();
}
