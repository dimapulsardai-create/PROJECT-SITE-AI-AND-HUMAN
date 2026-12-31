// ===== Мобильное меню =====
const burger = document.getElementById('burger');
const navList = document.getElementById('navList');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navList.classList.toggle('open');
});

navList.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navList.classList.remove('open');
  });
});

// ===== Подсветка активной вкладки при прокрутке =====
const navLinks = navList.querySelectorAll('.nav-link');
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', isActive);
      });
    });
  },
  // срабатывает, когда секция занимает центральную часть экрана
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

// ===== Анимация появления блоков при скролле =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ===== Счётчики в главном экране =====
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * progress);
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((el) => counterObserver.observe(el));

// ===== Фоновая сеть нейронов в hero =====
const bgCanvas = document.getElementById('neuronCanvas');
const bgCtx = bgCanvas.getContext('2d');
let bgNodes = [];

function resizeBgCanvas() {
  bgCanvas.width = bgCanvas.offsetWidth;
  bgCanvas.height = bgCanvas.offsetHeight;
  initBgNodes();
}

function initBgNodes() {
  const count = Math.min(Math.floor(bgCanvas.width / 28), 60);
  bgNodes = Array.from({ length: count }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2 + 1,
  }));
}

function drawBgNetwork() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  // связи между близкими узлами
  for (let i = 0; i < bgNodes.length; i++) {
    for (let j = i + 1; j < bgNodes.length; j++) {
      const dx = bgNodes[i].x - bgNodes[j].x;
      const dy = bgNodes[i].y - bgNodes[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 140) {
        bgCtx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 140) * 0.25})`;
        bgCtx.lineWidth = 1;
        bgCtx.beginPath();
        bgCtx.moveTo(bgNodes[i].x, bgNodes[i].y);
        bgCtx.lineTo(bgNodes[j].x, bgNodes[j].y);
        bgCtx.stroke();
      }
    }
  }

  // узлы
  bgNodes.forEach((n) => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > bgCanvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > bgCanvas.height) n.vy *= -1;

    bgCtx.fillStyle = 'rgba(34, 211, 238, 0.7)';
    bgCtx.beginPath();
    bgCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    bgCtx.fill();
  });

  requestAnimationFrame(drawBgNetwork);
}

resizeBgCanvas();
window.addEventListener('resize', resizeBgCanvas);
drawBgNetwork();

// ===== Интерактивный нейрон: три слоя, импульс по клику =====
const demoCanvas = document.getElementById('neuronDemo');
const demoCtx = demoCanvas.getContext('2d');
const hint = document.getElementById('neuronHint');

// фиксированная внутренняя система координат
const W = 800;
const H = 320;
demoCanvas.width = W;
demoCanvas.height = H;

const layers = [
  { x: 130, count: 3, nodes: [] },
  { x: 400, count: 5, nodes: [] },
  { x: 670, count: 2, nodes: [] },
];

layers.forEach((layer) => {
  const gap = H / (layer.count + 1);
  for (let i = 0; i < layer.count; i++) {
    layer.nodes.push({ x: layer.x, y: gap * (i + 1), glow: 0 });
  }
});

// связи между соседними слоями
const links = [];
for (let l = 0; l < layers.length - 1; l++) {
  layers[l].nodes.forEach((a) => {
    layers[l + 1].nodes.forEach((b) => {
      links.push({ from: a, to: b });
    });
  });
}

let pulses = []; // летящие импульсы
let animating = false;

function drawNetwork() {
  demoCtx.clearRect(0, 0, W, H);

  // связи
  links.forEach((link) => {
    const intensity = Math.min(link.from.glow, link.to.glow);
    demoCtx.strokeStyle =
      intensity > 0.05
        ? `rgba(139, 92, 246, ${0.15 + intensity * 0.6})`
        : 'rgba(255, 255, 255, 0.08)';
    demoCtx.lineWidth = 1;
    demoCtx.beginPath();
    demoCtx.moveTo(link.from.x, link.from.y);
    demoCtx.lineTo(link.to.x, link.to.y);
    demoCtx.stroke();
  });

  // узлы
  layers.forEach((layer, li) => {
    layer.nodes.forEach((node) => {
      const glow = node.glow;
      const radius = 16 + glow * 6;

      if (glow > 0.05) {
        const gradient = demoCtx.createRadialGradient(
          node.x, node.y, 0, node.x, node.y, radius * 2.5
        );
        gradient.addColorStop(0, `rgba(139, 92, 246, ${glow * 0.5})`);
        gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
        demoCtx.fillStyle = gradient;
        demoCtx.beginPath();
        demoCtx.arc(node.x, node.y, radius * 2.5, 0, Math.PI * 2);
        demoCtx.fill();
      }

      demoCtx.fillStyle = glow > 0.05
        ? `rgba(${139 + glow * 80}, ${92 + glow * 100}, 246, 1)`
        : '#2a2a45';
      demoCtx.beginPath();
      demoCtx.arc(node.x, node.y, radius, 0, Math.PI * 2);
      demoCtx.fill();

      demoCtx.strokeStyle = li === 0 ? '#22d3ee' : '#8b5cf6';
      demoCtx.lineWidth = 2;
      demoCtx.stroke();
    });
  });

  // импульсы
  pulses = pulses.filter((p) => {
    p.progress += 0.03;
    const t = Math.min(p.progress, 1);
    const x = p.from.x + (p.to.x - p.from.x) * t;
    const y = p.from.y + (p.to.y - p.from.y) * t;

    demoCtx.fillStyle = '#22d3ee';
    demoCtx.shadowColor = '#22d3ee';
    demoCtx.shadowBlur = 12;
    demoCtx.beginPath();
    demoCtx.arc(x, y, 5, 0, Math.PI * 2);
    demoCtx.fill();
    demoCtx.shadowBlur = 0;

    if (t >= 1) {
      p.to.glow = 1;
      // продолжаем импульс дальше, если это не последний слой
      const layerIndex = layers.findIndex((l) => l.nodes.includes(p.to));
      if (layerIndex < layers.length - 1) {
        const nextLayer = layers[layerIndex + 1];
        const targets = nextLayer.nodes.slice(0, 2);
        targets.forEach((target) => {
          pulses.push({ from: p.to, to: target, progress: 0 });
        });
      } else {
        hint.textContent = 'Импульс дошёл до выхода — так «решает» нейросеть';
      }
      return false;
    }
    return true;
  });

  // затухание свечения
  layers.forEach((layer) => {
    layer.nodes.forEach((node) => {
      node.glow *= 0.96;
      if (node.glow < 0.01) node.glow = 0;
    });
  });

  if (pulses.length > 0 || layers.some((l) => l.nodes.some((n) => n.glow > 0))) {
    requestAnimationFrame(drawNetwork);
  } else {
    animating = false;
    drawNetworkStatic();
  }
}

function drawNetworkStatic() {
  demoCtx.clearRect(0, 0, W, H);
  links.forEach((link) => {
    demoCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    demoCtx.lineWidth = 1;
    demoCtx.beginPath();
    demoCtx.moveTo(link.from.x, link.from.y);
    demoCtx.lineTo(link.to.x, link.to.y);
    demoCtx.stroke();
  });
  layers.forEach((layer, li) => {
    layer.nodes.forEach((node) => {
      demoCtx.fillStyle = '#2a2a45';
      demoCtx.beginPath();
      demoCtx.arc(node.x, node.y, 16, 0, Math.PI * 2);
      demoCtx.fill();
      demoCtx.strokeStyle = li === 0 ? '#22d3ee' : '#8b5cf6';
      demoCtx.lineWidth = 2;
      demoCtx.stroke();
    });
  });
}

function startPulse(x, y) {
  // ищем ближайший узел первого слоя
  let closest = null;
  let minDist = Infinity;
  layers[0].nodes.forEach((node) => {
    const dist = Math.hypot(node.x - x, node.y - y);
    if (dist < minDist) {
      minDist = dist;
      closest = node;
    }
  });

  if (!closest || minDist > 60) {
    hint.textContent = 'Нажимай прямо на узлы слева — они голубые';
    return;
  }

  closest.glow = 1;
  hint.textContent = 'Импульс бежит по сети...';

  layers[1].nodes.slice(0, 2).forEach((target) => {
    pulses.push({ from: closest, to: target, progress: 0 });
  });

  if (!animating) {
    animating = true;
    requestAnimationFrame(drawNetwork);
  }
}

// клик и касание
function getCanvasCoords(event) {
  const rect = demoCanvas.getBoundingClientRect();
  const scaleX = W / rect.width;
  const scaleY = H / rect.height;
  const source = event.touches ? event.touches[0] : event;
  return {
    x: (source.clientX - rect.left) * scaleX,
    y: (source.clientY - rect.top) * scaleY,
  };
}

demoCanvas.addEventListener('click', (event) => {
  const { x, y } = getCanvasCoords(event);
  startPulse(x, y);
});

drawNetworkStatic();