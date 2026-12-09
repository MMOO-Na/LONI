const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const questionCard = document.getElementById("questionCard");
const successPage = document.getElementById("successPage");
const hintText = document.getElementById("hintText");
const khabyWrap = document.getElementById("khabyWrap");
const canvas = document.getElementById("celebration");
let noClicks = 0;
const ctx = canvas.getContext("2d");

function moveNoButton() {
  // Move the "No" button to a different safe position inside the visible screen.
  const margin = 14;
  const rect = noBtn.getBoundingClientRect();
  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);
  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.right = "auto";
  noBtn.style.zIndex = "20";
}

noBtn.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse" || event.pointerType === "pen") moveNoButton();
});
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  noClicks += 1;

  if (noClicks === 3) {
    hintText.textContent = "خذ راحتك و اختار بصراحة";
  }

  if (noClicks === 5) {
    hintText.textContent = "شكلك ما قرأت السؤال 😴";
    yesBtn.classList.add("yes-double");
  }

  if (noClicks === 7) {
    noBtn.hidden = true;
    khabyWrap.hidden = false;
    khabyWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  questionCard.hidden = true;
  successPage.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  startFireworks();
});

let particles = [];
let animationFrame;
function resizeCanvas() {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burst(x, y) {
  const colors = ["#ff75b7", "#ffd166", "#b99cff", "#ffffff", "#ff477e"];
  for (let i = 0; i < 48; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 4;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 35, size: 2 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}
function draw() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.vx *= 0.99; p.life--;
    ctx.globalAlpha = Math.min(1, p.life / 25);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (particles.length) animationFrame = requestAnimationFrame(draw);
  else cancelAnimationFrame(animationFrame);
}
function startFireworks() {
  const w = window.innerWidth, h = window.innerHeight;
  burst(w * .22, h * .25);
  burst(w * .78, h * .22);
  setTimeout(() => burst(w * .5, h * .16), 450);
  setTimeout(() => burst(w * .32, h * .45), 900);
  draw();
}
