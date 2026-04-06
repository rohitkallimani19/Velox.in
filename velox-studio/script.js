/* ============================================
   VELOX STUDIO — JavaScript
   ============================================ */

// ---- DOM ----
const topbar = document.getElementById('topbar');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const loader = document.getElementById('loader');

// ---- Loader ----
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('done');
        initScrollAnims();
    }, 2000);
});

// ---- Hero Canvas — Gradient Orbs ----
const canvas = document.getElementById('heroCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h;
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const orbs = [
        { x: 0.2, y: 0.3, r: 300, color: 'rgba(59, 130, 246, 0.07)', dx: 0.0003, dy: 0.0002 },
        { x: 0.7, y: 0.6, r: 250, color: 'rgba(59, 130, 246, 0.05)', dx: -0.0002, dy: 0.0003 },
        { x: 0.5, y: 0.2, r: 200, color: 'rgba(96, 165, 250, 0.04)', dx: 0.0001, dy: -0.0002 },
        { x: 0.8, y: 0.8, r: 180, color: 'rgba(37, 211, 102, 0.03)', dx: -0.0003, dy: -0.0001 },
    ];

    let time = 0;
    function animateCanvas() {
        ctx.clearRect(0, 0, w, h);
        time += 0.01;
        orbs.forEach(orb => {
            const ox = (orb.x + Math.sin(time * 2 + orb.dx * 10000) * 0.05) * w;
            const oy = (orb.y + Math.cos(time * 1.5 + orb.dy * 10000) * 0.05) * h;
            const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
            grad.addColorStop(0, orb.color);
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        });
        requestAnimationFrame(animateCanvas);
    }
    animateCanvas();
}

// ---- Nav ----
window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 60);
});

burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});
nav.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', () => {
        burger.classList.remove('open');
        nav.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' });
    });
});

// ---- Scroll Reveal ----
function initScrollAnims() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const d = parseInt(entry.target.dataset.d || 0);
                setTimeout(() => entry.target.classList.add('vis'), d);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('[data-a]').forEach(el => obs.observe(el));
}

// ---- Work cards hover glow ----
document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty('--gx', x + 'px');
        card.style.setProperty('--gy', y + 'px');
    });
});

// ---- Pricing card hover ----
document.querySelectorAll('.price-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });
});
