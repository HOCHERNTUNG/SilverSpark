/* SilverSpark Product Experience Exhibit — Adhering Strictly to DESIGN.md */

let activeSceneIndex = 0;
const sceneCount = 10;

document.addEventListener('DOMContentLoaded', () => {
  initConstellationCanvas();
  initSceneChoreography();
  initReplayLearningSimulation();
});

/* 1. The Beating Heart: Living Memory Roots Constellation Canvas */
let rootsCanvas, rootsCtx;
let memoryNodes = [];
let memoryLinks = [];
let isReplayActive = false;

function initConstellationCanvas() {
  rootsCanvas = document.getElementById('living-roots-canvas');
  if (!rootsCanvas) return;

  rootsCtx = rootsCanvas.getContext('2d');
  resizeRootsCanvas();
  window.addEventListener('resize', resizeRootsCanvas);

  buildInitialConstellation();
  requestAnimationFrame(animateLivingRoots);
}

function resizeRootsCanvas() {
  if (!rootsCanvas) return;
  rootsCanvas.width = window.innerWidth;
  rootsCanvas.height = window.innerHeight;
}

function buildInitialConstellation() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  memoryNodes = [
    { id: 'tan', label: 'Uncle Tan', sub: 'Taxi Driver', x: cx - 200, y: cy - 70, radius: 24, glow: true },
    { id: 'lee', label: 'Uncle Lee', sub: 'Airport Welder', x: cx + 200, y: cy - 70, radius: 24, glow: true },
    { id: 'changi', label: 'Changi 1978', sub: 'Shared History', x: cx, y: cy - 150, radius: 20, glow: true },
    { id: 'may', label: 'Aunty May', sub: 'Kampong Chef', x: cx - 280, y: cy + 130, radius: 18, glow: false },
    { id: 'raj', label: 'Uncle Raj', sub: 'Physics Teacher', x: cx + 280, y: cy + 130, radius: 18, glow: false },
    { id: 'photo', label: 'SLR Cameras', sub: 'Passion', x: cx + 110, y: cy + 150, radius: 16, glow: false },
    { id: 'hokkien', label: 'Hokkien', sub: 'Dialect', x: cx - 110, y: cy + 150, radius: 16, glow: false }
  ];

  memoryLinks = [
    { source: 'tan', target: 'changi', reason: 'Both lived in Changi 1978' },
    { source: 'lee', target: 'changi', reason: 'Terminal 1 Construction' },
    { source: 'tan', target: 'lee', reason: 'Shared Transport History' },
    { source: 'may', target: 'tan', reason: 'Both speak Hokkien' },
    { source: 'raj', target: 'lee', reason: 'Engineering & Physics' },
    { source: 'raj', target: 'photo', reason: 'Optical Physics' }
  ];
}

function animateLivingRoots() {
  if (!rootsCtx) return;
  rootsCtx.clearRect(0, 0, rootsCanvas.width, rootsCanvas.height);

  // Render organic links
  memoryLinks.forEach(link => {
    const s = memoryNodes.find(n => n.id === link.source);
    const t = memoryNodes.find(n => n.id === link.target);

    if (s && t) {
      rootsCtx.beginPath();
      rootsCtx.moveTo(s.x, s.y);
      rootsCtx.lineTo(t.x, t.y);

      if (activeSceneIndex >= 2) {
        rootsCtx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        rootsCtx.lineWidth = 2;
      } else {
        rootsCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        rootsCtx.lineWidth = 1;
      }
      rootsCtx.stroke();
    }
  });

  // Render organic nodes
  memoryNodes.forEach(n => {
    rootsCtx.beginPath();
    rootsCtx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);

    if (activeSceneIndex >= 2 && n.glow) {
      rootsCtx.fillStyle = '#FFFFFF';
      rootsCtx.strokeStyle = '#F59E0B';
      rootsCtx.lineWidth = 3;
      rootsCtx.shadowColor = '#F59E0B';
      rootsCtx.shadowBlur = 15;
    } else {
      rootsCtx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      rootsCtx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      rootsCtx.lineWidth = 1;
      rootsCtx.shadowBlur = 0;
    }

    rootsCtx.fill();
    rootsCtx.stroke();
    rootsCtx.shadowBlur = 0;

    if (activeSceneIndex >= 2) {
      rootsCtx.fillStyle = '#FFFFFF';
      rootsCtx.font = '600 12px Inter';
      rootsCtx.textAlign = 'center';
      rootsCtx.fillText(n.label, n.x, n.y + n.radius + 16);
    }
  });

  requestAnimationFrame(animateLivingRoots);
}

/* 2. 10-Scene Morphing Choreography */
function initSceneChoreography() {
  const sceneViews = document.querySelectorAll('.scene-composition');
  const prevBtn = document.getElementById('btn-prev-exhibit');
  const nextBtn = document.getElementById('btn-next-exhibit');
  const counterLabel = document.getElementById('exhibit-counter-label');

  function gotoScene(index) {
    if (index < 0 || index >= sceneCount) return;
    activeSceneIndex = index;

    sceneViews.forEach((view, i) => {
      view.classList.toggle('active', i === activeSceneIndex);
    });

    if (counterLabel) {
      counterLabel.textContent = `${activeSceneIndex + 1} / ${sceneCount}`;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => gotoScene(activeSceneIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => gotoScene(activeSceneIndex + 1));

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      gotoScene(activeSceneIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      gotoScene(activeSceneIndex - 1);
    }
  });

  // Wheel navigation with cooldown
  let isCooling = false;
  window.addEventListener('wheel', (e) => {
    if (isCooling) return;
    isCooling = true;

    if (e.deltaY > 0) gotoScene(activeSceneIndex + 1);
    else if (e.deltaY < 0) gotoScene(activeSceneIndex - 1);

    setTimeout(() => { isCooling = false; }, 700);
  });

  gotoScene(0);
}

/* 3. Replay 6 Months of Learning Simulation (Scene Five Beating Heart) */
function initReplayLearningSimulation() {
  const replayBtn = document.getElementById('btn-replay-learning');
  if (!replayBtn) return;

  replayBtn.addEventListener('click', () => {
    if (isReplayActive) return;
    isReplayActive = true;

    // Expand nodes
    let step = 0;
    const interval = setInterval(() => {
      step++;
      memoryNodes.forEach(n => {
        n.radius = Math.random() * 6 + 18;
      });

      if (step > 8) {
        clearInterval(interval);
        isReplayActive = false;
        memoryNodes.forEach(n => n.radius = 22);
      }
    }, 250);
  });
}
