export function initLiquid4D(): void {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 960;

  // 1. Mouse-linked restrained 3D tilt & specular spotlight
  if (!reducedMotion && !isMobile) {
    const cards = document.querySelectorAll<HTMLElement>('[data-glass-tilt="true"]');
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        card.style.setProperty('--mx', `${px.toFixed(1)}%`);
        card.style.setProperty('--my', `${py.toFixed(1)}%`);

        const rx = ((y / rect.height) - 0.5) * -3.2;
        const ry = ((x / rect.width) - 0.5) * 3.2;
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 2. Hero 3D Apparatus mouse & scroll parallax
  const heroRig = document.getElementById('hero-3d-rig');
  if (heroRig && !reducedMotion) {
    let mouseRX = 0;
    let mouseRY = 0;
    let scrollTilt = 0;

    const applyRigTransform = () => {
      heroRig.style.transform = `perspective(1200px) rotateX(${(mouseRX + scrollTilt).toFixed(2)}deg) rotateY(${mouseRY.toFixed(2)}deg)`;
    };

    if (!isMobile) {
      window.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          mouseRY = nx * 10;
          mouseRX = ny * -7;
          applyRigTransform();
        },
        { passive: true }
      );
    }

    window.addEventListener(
      'scroll',
      () => {
        const y = Math.min(window.scrollY, 500);
        scrollTilt = (y / 500) * 6;
        applyRigTransform();
      },
      { passive: true }
    );
  }

  // 3. Sparse desktop-only tech particles via lightweight Canvas
  const canvas = document.getElementById('spatial-particles') as HTMLCanvasElement | null;
  if (canvas && !reducedMotion && !isMobile) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);
      const count = 26;
      const dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.2,
        r: 1 + Math.random() * 1.4,
        orange: i % 5 === 0,
      }));

      const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', resize, { passive: true });

      const tick = () => {
        ctx.clearRect(0, 0, w, h);
        for (const d of dots) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -10) d.y = h + 10;
          if (d.x < -10) d.x = w + 10;
          if (d.x > w + 10) d.x = -10;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.orange ? 'rgba(255, 94, 43, 0.42)' : 'rgba(100, 116, 139, 0.28)';
          ctx.fill();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
}
