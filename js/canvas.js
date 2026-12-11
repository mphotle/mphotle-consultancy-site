const canvas = document.getElementById('tech-bg-canvas');
const ctx = canvas.getContext('2d');
const toggleMotionBtn = document.getElementById('toggle-motion-btn');

let width = 0;
let height = 0;
let dpr = 1;
let isPaused = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let animFrameId = null;

const palette = [
        { main: '#2563EB', glow: 'rgba(37, 99, 235, 0.28)' },  // Cobalt Blue
        { main: '#0284C7', glow: 'rgba(2, 132, 199, 0.28)' },  // Cyan
        { main: '#4F46E5', glow: 'rgba(79, 70, 229, 0.26)' },  // Indigo
        { main: '#0D9488', glow: 'rgba(13, 148, 136, 0.26)' }  // Teal
    ];

const gridStep = 72;
let packets = [];
let nodes = [];

function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildCircuitElements();
    drawFrame(0);
}

function buildCircuitElements() {
    const cols = Math.ceil(width / gridStep) + 1;
    const rows = Math.ceil(height / gridStep) + 1;

    nodes = [];
    for (let c = 1; c < cols - 1; c++) {
        for (let r = 1; r < rows - 1; r++) {
            if ((c * 7 + r * 13) % 9 === 0) {
                nodes.push({
                    x: c * gridStep,
                    y: r * gridStep,
                    color: palette[(c + r) % palette.length],
                    phase: (c * 0.7 + r * 1.1) % (Math.PI * 2)
                });
            }
        }
    }

    const count = width < 640 ? 14 : 24;
    packets = [];
    for (let i = 0; i < count; i++) {
        const horizontal = i % 2 === 0;
        const color = palette[i % palette.length];
        const lane = horizontal
            ? (Math.floor(Math.random() * Math.max(2, rows - 1)) + 1) * gridStep
            : (Math.floor(Math.random() * Math.max(2, cols - 1)) + 1) * gridStep;

        packets.push({
            horizontal,
            lane,
            pos: Math.random() * (horizontal ? width : height),
            speed: (0.45 + Math.random() * 0.55) * (i % 3 === 0 ? -1 : 1),
            length: 55 + Math.random() * 65,
            color
        });
    }
}

function drawFrame(timeMs) {
    ctx.clearRect(0, 0, width, height);

    // Subtle orthogonal schematic grid lines
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = gridStep; x < width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
    }
    for (let y = gridStep; y < height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Soft glowing intersection nodes
    const t = timeMs * 0.0018;
    for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.5 + 0.5 * Math.sin(t + n.phase);
        const haloRadius = 10 + pulse * 8;

        const grad = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, haloRadius);
        grad.addColorStop(0, n.color.glow);
        grad.addColorStop(1, 'rgba(238, 244, 251, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = n.color.main;
        ctx.globalAlpha = 0.45 + pulse * 0.35;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // Luminous data packets traveling along orthogonal buses
    for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        if (!isPaused) {
        p.pos += p.speed;
            const limit = p.horizontal ? width + p.length : height + p.length;
            if (p.speed > 0 && p.pos > limit) {
                p.pos = -p.length;
            } else if (p.speed < 0 && p.pos < -p.length) {
                p.pos = limit;
            }
        }

        const dir = p.speed >= 0 ? 1 : -1;
        let x1, y1, x2, y2;
        if (p.horizontal) {
            x1 = p.pos - dir * p.length;
            y1 = p.lane;
            x2 = p.pos;
            y2 = p.lane;
        } else {
            x1 = p.lane;
            y1 = p.pos - dir * p.length;
            x2 = p.lane;
            y2 = p.pos;
        }

        // Soft ambient color aura behind packet
        const aura = ctx.createRadialGradient(x2, y2, 2, x2, y2, 34);
        aura.addColorStop(0, p.color.glow);
        aura.addColorStop(1, 'rgba(238, 244, 251, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(x2, y2, 34, 0, Math.PI * 2);
        ctx.fill();

        // Luminous trail
        const lineGrad = ctx.createLinearGradient(x1, y1, x2, y2);
        lineGrad.addColorStop(0, 'rgba(238, 244, 251, 0)');
        lineGrad.addColorStop(1, p.color.main);

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Packet head dot
        ctx.fillStyle = p.color.main;
        ctx.beginPath();
        ctx.arc(x2, y2, 2.8, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animateLoop(now) {
    drawFrame(now);
    if (!isPaused) {
        animFrameId = requestAnimationFrame(animateLoop);
    }
}

function syncMotionButton() {
    if (!toggleMotionBtn) return;
    toggleMotionBtn.setAttribute('aria-pressed', String(isPaused));
    toggleMotionBtn.textContent = isPaused ? 'Resume background motion' : 'Pause background motion';
}

if (toggleMotionBtn) {
    toggleMotionBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        syncMotionButton();
        if (!isPaused) {
            animFrameId = requestAnimationFrame(animateLoop);
        } else if (animFrameId) {
            cancelAnimationFrame(animFrameId);
        }
    });
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
syncMotionButton();
if (!isPaused) {
    animFrameId = requestAnimationFrame(animateLoop);
}
