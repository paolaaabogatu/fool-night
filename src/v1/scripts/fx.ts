// Global effects: glowing spores, petal bursts on click, custom cursor, scroll reveals.

type Particle = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	r: number;
	life: number;
	max: number;
	rot: number;
	vr: number;
	kind: 'spore' | 'petal';
	hue: string;
};

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('fx') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let W = 0;
let H = 0;
const dpr = Math.min(window.devicePixelRatio || 1, 2);

function resize() {
	W = window.innerWidth;
	H = window.innerHeight;
	canvas.width = W * dpr;
	canvas.height = H * dpr;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);

const particles: Particle[] = [];
const PETAL_COLORS = ['#ff3d7f', '#ff9ec4', '#ffd479', '#7fffd4', '#ffffff'];

function spawnSpore(initial = false) {
	particles.push({
		x: Math.random() * W,
		y: initial ? Math.random() * H : H + 10,
		vx: (Math.random() - 0.5) * 0.25,
		vy: -0.2 - Math.random() * 0.5,
		r: 0.6 + Math.random() * 1.8,
		life: 0,
		max: 600 + Math.random() * 600,
		rot: 0,
		vr: 0,
		kind: 'spore',
		hue: Math.random() < 0.75 ? '#7fffd4' : '#ff9ec4',
	});
}

export function burst(x: number, y: number, n = 40, power = 1) {
	if (reduced) n = Math.min(n, 8);
	for (let i = 0; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const s = (2 + Math.random() * 6) * power;
		particles.push({
			x,
			y,
			vx: Math.cos(a) * s,
			vy: Math.sin(a) * s - 1.5,
			r: 4 + Math.random() * 7,
			life: 0,
			max: 90 + Math.random() * 80,
			rot: Math.random() * Math.PI,
			vr: (Math.random() - 0.5) * 0.3,
			kind: 'petal',
			hue: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
		});
	}
}
(window as any).fnBurst = burst;

for (let i = 0; i < (reduced ? 20 : 70); i++) spawnSpore(true);

let mx = W / 2;
let my = H / 2;

function drawPetal(p: Particle, alpha: number) {
	ctx.save();
	ctx.translate(p.x, p.y);
	ctx.rotate(p.rot);
	ctx.globalAlpha = alpha;
	ctx.fillStyle = p.hue;
	ctx.shadowColor = p.hue;
	ctx.shadowBlur = 12;
	ctx.beginPath();
	ctx.moveTo(0, -p.r);
	ctx.quadraticCurveTo(p.r * 0.9, 0, 0, p.r);
	ctx.quadraticCurveTo(-p.r * 0.9, 0, 0, -p.r);
	ctx.fill();
	ctx.restore();
}

function tick() {
	ctx.clearRect(0, 0, W, H);
	ctx.globalCompositeOperation = 'lighter';
	for (let i = particles.length - 1; i >= 0; i--) {
		const p = particles[i];
		p.life++;
		if (p.kind === 'spore') {
			// spores drift and are gently pushed away by the cursor
			const dx = p.x - mx;
			const dy = p.y - my;
			const d2 = dx * dx + dy * dy;
			if (d2 < 14000) {
				p.vx += (dx / Math.sqrt(d2 + 1)) * 0.08;
				p.vy += (dy / Math.sqrt(d2 + 1)) * 0.08;
			}
			p.vx *= 0.98;
			p.vy = p.vy * 0.98 - 0.006;
			p.x += p.vx + Math.sin((p.life + i * 13) * 0.02) * 0.2;
			p.y += p.vy;
			const a = Math.min(1, p.life / 60) * (0.5 + 0.5 * Math.sin(p.life * 0.05 + i));
			ctx.globalAlpha = a * 0.9;
			ctx.fillStyle = p.hue;
			ctx.shadowColor = p.hue;
			ctx.shadowBlur = 10;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fill();
			if (p.y < -20 || p.life > p.max) {
				particles.splice(i, 1);
				spawnSpore();
			}
		} else {
			p.vx *= 0.96;
			p.vy = p.vy * 0.96 + 0.08;
			p.x += p.vx + Math.sin(p.life * 0.1) * 0.6;
			p.y += p.vy;
			p.rot += p.vr;
			const t = p.life / p.max;
			drawPetal(p, 1 - t);
			if (p.life > p.max) particles.splice(i, 1);
		}
	}
	ctx.globalAlpha = 1;
	ctx.shadowBlur = 0;
	ctx.globalCompositeOperation = 'source-over';
	requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Cursor
const cursor = document.querySelector('.cursor') as HTMLElement;
let cx = mx;
let cy = my;
window.addEventListener('pointermove', (e) => {
	mx = e.clientX;
	my = e.clientY;
	const t = e.target as HTMLElement;
	cursor.classList.toggle('big', !!t.closest('a, button, [data-hover]'));
});
(function follow() {
	cx += (mx - cx) * 0.2;
	cy += (my - cy) * 0.2;
	cursor.style.transform = `translate(${cx}px, ${cy}px)`;
	requestAnimationFrame(follow);
})();

window.addEventListener('pointerdown', (e) => {
	burst(e.clientX, e.clientY, 26, 0.8);
});

// Scroll reveals
const io = new IntersectionObserver(
	(entries) => {
		for (const en of entries) {
			if (en.isIntersecting) {
				en.target.classList.add('in');
				io.unobserve(en.target);
			}
		}
	},
	{ threshold: 0.2 },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
