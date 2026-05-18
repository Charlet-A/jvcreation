// 1. SCROLL FUNCTION
function scrollToSection(id) {
    const section = document.getElementById(id);
    if(section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// 2. LOGO INTRO ANIMATION (JV Creations)
const logoCanvas = document.getElementById("logoCanvas");
const lCtx = logoCanvas.getContext("2d");
logoCanvas.width = window.innerWidth;
logoCanvas.height = window.innerHeight;

let cx = logoCanvas.width / 2, cy = logoCanvas.height / 2;
const logoParticles = [], COUNT = 1200;
let showText = false, swipeStage = false;
let textX = cx, textY = cy + 105, textSize = 38;
let displayWord = "JV Creations";
const cornerX = 60, cornerY = 40;

// Offscreen canvas for JV text mapping
const off = document.createElement("canvas");
off.width = logoCanvas.width;
off.height = logoCanvas.height;
const offCtx = off.getContext("2d");
offCtx.font = "bold 200px Arial";
offCtx.textAlign = "center";
offCtx.textBaseline = "middle";
offCtx.fillStyle = "white";
offCtx.fillText("JV", cx, cy);

const imgData = offCtx.getImageData(0, 0, logoCanvas.width, logoCanvas.height).data;
const pixels = [];
for (let y = 0; y < logoCanvas.height; y += 4) {
    for (let x = 0; x < logoCanvas.width; x += 4) {
        if (imgData[(y * logoCanvas.width + x) * 4] > 128) pixels.push({ x, y });
    }
}

// Initialize logo particles
for (let i = 0; i < COUNT; i++) {
    const t = pixels[Math.floor(Math.random() * pixels.length)] || {x: cx, y: cy};
    logoParticles.push({
        x: Math.random() * logoCanvas.width,
        y: Math.random() * logoCanvas.height,
        tx: t.x,
        ty: t.y,
        angle: Math.random() * 6,
        speed: Math.random() * 0.05 + 0.03,
        len: Math.random() * 4 + 2
    });
}

function animateLogo() {
    if (!swipeStage) {
        lCtx.fillStyle = "rgba(17,17,17,0.18)";
        lCtx.fillRect(0, 0, logoCanvas.width, logoCanvas.height);
    } else {
        lCtx.clearRect(0, 0, logoCanvas.width, logoCanvas.height);
    }

    const gx = swipeStage ? cornerX : cx;
    const gy = swipeStage ? cornerY : cy;
    const grad = lCtx.createLinearGradient(gx - 80, gy, gx + 80, gy);
    grad.addColorStop(0, "#ff2a7f");
    grad.addColorStop(0.5, "#fff");
    grad.addColorStop(1, "#ff2a7f");

    let closeCount = 0;
    logoParticles.forEach(p => {
        if (!swipeStage) {
            p.x += (p.tx - p.x) * p.speed;
            p.y += (p.ty - p.y) * p.speed;
            if (Math.abs(p.x - p.tx) < 3) closeCount++;
        } else {
            p.x += (cornerX + (p.tx - cx) * 0.12 - p.x) * 0.08;
            p.y += (cornerY + (p.ty - cy) * 0.12 - p.y) * 0.08;
            p.len = 1.2;
        }
        lCtx.strokeStyle = grad;
        lCtx.lineWidth = 2;
        lCtx.beginPath();
        lCtx.moveTo(p.x - Math.cos(p.angle) * p.len, p.y - Math.sin(p.angle) * p.len);
        lCtx.lineTo(p.x + Math.cos(p.angle) * p.len, p.y + Math.sin(p.angle) * p.len);
        lCtx.stroke();
        p.angle += 0.06;
    });

    if (showText) {
        if (swipeStage) {
            displayWord = "Creations";
            textX += (cornerX + 18 - textX) * 0.08;
            textY += (cornerY + 8 - textY) * 0.08;
            textSize += (16 - textSize) * 0.08;
        }
        lCtx.fillStyle = "white";
        lCtx.font = `bold ${textSize}px Arial`;
        lCtx.textAlign = swipeStage ? "left" : "center";
        lCtx.fillText(displayWord, textX, textY);
    }

    if (!swipeStage && (closeCount / COUNT) > 0.85) {
        showText = true;
        setTimeout(() => {
            swipeStage = true;
            setTimeout(() => {
                sessionStorage.setItem("jv_done", "true");
                logoCanvas.style.pointerEvents = "none";
                logoCanvas.classList.add("canvas-behind");
                document.querySelector(".navbar-container")?.classList.add("show-ui");
                document.querySelectorAll(".page, .top-actions, section").forEach(el => el.classList.add("show-ui"));
                
                const mainDiamonds = document.querySelectorAll(".diamond:not(.d-gap)");
                const gapDiamonds = document.querySelectorAll(".diamond.d-gap");
                mainDiamonds.forEach((el, i) => { setTimeout(() => el.classList.add("show"), i * 80); });
                setTimeout(() => { gapDiamonds.forEach((el, i) => { setTimeout(() => el.classList.add("show"), i * 60); }); }, 200);
            }, 400);
        }, 400);
    }
    requestAnimationFrame(animateLogo);
}
animateLogo();
const hasAnimated = sessionStorage.getItem("jv_done") === "true";
if (hasAnimated) {
    const logoCanvas = document.getElementById("logoCanvas");

    if (logoCanvas) {
        logoCanvas.style.display = "none";
    }

    document.querySelector(".navbar-container")?.classList.add("show-ui");

    document.querySelectorAll(".page, .top-actions, section").forEach(el => {
        el.classList.add("show-ui");
        el.style.opacity = "1";
        el.style.visibility = "visible";
    });
}
// 3. SETTINGS DROPDOWN LOGIC
const settingsBtn = document.querySelector(".settings");
const settingsDropdown = document.getElementById("settingsDropdown");
const submenus = document.querySelectorAll(".submenu");

if(settingsBtn && settingsDropdown) {
    settingsBtn.addEventListener("mouseenter", () => { settingsDropdown.style.display = "block"; });
    settingsDropdown.addEventListener("mouseleave", () => { 
        settingsDropdown.style.display = "none"; 
        document.querySelectorAll(".submenu-menu").forEach(m => m.style.display = "none"); 
    });

    submenus.forEach(sub => {
        const menu = sub.querySelector(".submenu-menu");
        sub.addEventListener("mouseenter", () => { 
            document.querySelectorAll(".submenu-menu").forEach(m => { if (m !== menu) m.style.display = "none"; }); 
            if(menu) menu.style.display = "block"; 
        });
        sub.addEventListener("mouseleave", () => { if(menu) menu.style.display = "none"; });
    });
}

// 4. ZOOM STRIKES JS
const strikeContainer = document.getElementById('canvas-container');
const strikeColors = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFFFF', '#0099FF'];

if(strikeContainer) {
    for (let i = 0; i < 120; i++) {
        const strike = document.createElement('div');
        strike.className = 'strike';
        const rotation = Math.random() * 360;
        const color = strikeColors[Math.floor(Math.random() * strikeColors.length)];
        strike.style.setProperty('--r', `${rotation}deg`);
        strike.style.background = `linear-gradient(to bottom, transparent, ${color}, transparent)`;
        strike.style.animation = `zoom-strike ${1 + Math.random() * 2}s linear ${Math.random() * 4}s infinite`;
        strikeContainer.appendChild(strike);
    }
}

// 5. BACKGROUND PARTICLES (bgCanvas)
const bgCanvas = document.getElementById('bgCanvas');
if(bgCanvas) {
    const bCtx = bgCanvas.getContext('2d');
    let bWidth, bHeight, bgParticles;

    function initBg(){
        bWidth = bgCanvas.width = window.innerWidth;
        bHeight = bgCanvas.height = window.innerHeight;
        bgParticles = [];
        for(let i=0; i<100; i++){
            bgParticles.push({
                x: Math.random() * bWidth,
                y: Math.random() * bHeight,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2
            });
        }
    }

    function drawBg(){
        bCtx.clearRect(0, 0, bWidth, bHeight);
        bCtx.fillStyle = "rgba(255, 255, 255, 0.3)";
        bgParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > bWidth) p.vx *= -1;
            if (p.y < 0 || p.y > bHeight) p.vy *= -1;
            bCtx.beginPath();
            bCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            bCtx.fill();
        });
        requestAnimationFrame(drawBg);
    }

    window.addEventListener('resize', () => {
        logoCanvas.width = window.innerWidth;
        logoCanvas.height = window.innerHeight;
        initBg();
    });

    initBg();
    drawBg();
}
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const numberOfParticles = 100;

class Particle{

constructor(){
this.x = Math.random()*canvas.width;
this.y = Math.random()*canvas.height;
this.size = 2;
this.speedX = Math.random()*1 - 0.5;
this.speedY = Math.random()*1 - 0.5;
}

update(){
this.x += this.speedX;
this.y += this.speedY;

if(this.x > canvas.width || this.x < 0){
this.speedX *= -1;
}

if(this.y > canvas.height || this.y < 0){
this.speedY *= -1;
}
}

draw(){
ctx.fillStyle="rgba(0,242,254,0.8)";
ctx.beginPath();
ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
ctx.fill();
}

}

function init(){

for(let i=0;i<numberOfParticles;i++){
particlesArray.push(new Particle());
}

}

function handleParticles(){

for(let i=0;i<particlesArray.length;i++){

particlesArray[i].update();
particlesArray[i].draw();

for(let j=i;j<particlesArray.length;j++){

const dx = particlesArray[i].x - particlesArray[j].x;
const dy = particlesArray[i].y - particlesArray[j].y;

const distance = Math.sqrt(dx*dx + dy*dy);

if(distance < 150){

ctx.strokeStyle=`rgba(112,0,255,${1-distance/150})`;
ctx.lineWidth=1;

ctx.beginPath();
ctx.moveTo(particlesArray[i].x,particlesArray[i].y);
ctx.lineTo(particlesArray[j].x,particlesArray[j].y);
ctx.stroke();

}

}

}

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);
handleParticles();
requestAnimationFrame(animate);

}

init();
animate();

window.addEventListener("resize",function(){

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

particlesArray=[];
init();

});
// 1. SCROLL TO TOP FUNCTION
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 2. SHOW/HIDE LOGIC & PROGRESS BAR
window.addEventListener("scroll", function() {
    const fabBtn = document.querySelector(".tool-btn-fixed");
    const progressCircle = document.querySelector(".progress-ring__circle");
    const homeSection = document.querySelector("#home"); // Unga home section ID

    if (fabBtn && homeSection) {
        const homeHeight = homeSection.offsetHeight;
        const scrollPos = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Home page-la hide panni matha sections-la show panrathu
        if (scrollPos > homeHeight - 100) {
            fabBtn.classList.add("active");
        } else {
            fabBtn.classList.remove("active");
        }

        // Scroll Progress Ring Calculation
        const progress = (scrollPos / totalHeight) * 150.8;
        if(progressCircle) {
            progressCircle.style.strokeDashoffset = 150.8 - progress;
        }
    }
});