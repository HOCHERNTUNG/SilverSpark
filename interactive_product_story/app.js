/* SilverSpark Interactive Product Story Engine */

let currentSectionIndex = 0;
const totalSections = 8;

document.addEventListener('DOMContentLoaded', () => {
  initSingaporeGraphCanvas();
  initSectionRouter();
  initGrowthScrubber();
});

/* 1. Singapore Map Node Morph Canvas Engine */
let graphCanvas, graphCtx;
let storyNodes = [];
let storyLinks = [];
let isSingaporeMorphActive = false;

function initSingaporeGraphCanvas() {
  graphCanvas = document.getElementById('singapore-graph-canvas');
  if (!graphCanvas) return;

  graphCtx = graphCanvas.getContext('2d');
  resizeGraphCanvas();
  window.addEventListener('resize', resizeGraphCanvas);

  buildNodes();
  requestAnimationFrame(animateSingaporeGraph);
}

function resizeGraphCanvas() {
  if (!graphCanvas) return;
  graphCanvas.width = window.innerWidth;
  graphCanvas.height = window.innerHeight;
}

function buildNodes() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  // Geographic outline coordinates resembling Singapore island
  const singaporeCoords = [
    { x: cx - 220, y: cy - 40 }, // West Jurong
    { x: cx - 140, y: cy - 90 }, // Kranji / North
    { x: cx - 60, y: cy - 110 }, // Woodlands
    { x: cx + 40, y: cy - 100 }, // Seletar / Sengkang
    { x: cx + 160, y: cy - 70 }, // Pasir Ris / Changi
    { x: cx + 240, y: cy - 20 }, // Changi East
    { x: cx + 180, y: cy + 50 }, // Bedok / Marine Parade
    { x: cx + 80, y: cy + 70 },  // Marina Bay
    { x: cx - 20, y: cy + 60 },  // Bukit Merah / Harbourfront
    { x: cx - 120, y: cy + 40 }, // Clementi
    { x: cx - 180, y: cy + 10 }  // Tuas / Pioneer
  ];

  storyNodes = [
    { id: 'tan', label: 'Uncle Tan (Taxi)', origX: cx - 180, origY: cy - 60, targetX: singaporeCoords[4].x, targetY: singaporeCoords[4].y, x: cx - 180, y: cy - 60, r: 24 },
    { id: 'lee', label: 'Uncle Lee (Welder)', origX: cx + 180, origY: cy - 60, targetX: singaporeCoords[5].x, targetY: singaporeCoords[5].y, x: cx + 180, y: cy - 60, r: 24 },
    { id: 'changi', label: 'Changi 1978', origX: cx, origY: cy - 140, targetX: singaporeCoords[3].x, targetY: singaporeCoords[3].y, x: cx, y: cy - 140, r: 20 },
    { id: 'may', label: 'Aunty May (Laksa)', origX: cx - 240, origY: cy + 120, targetX: singaporeCoords[8].x, targetY: singaporeCoords[8].y, x: cx - 240, y: cy + 120, r: 18 },
    { id: 'raj', label: 'Uncle Raj (Physics)', origX: cx + 240, origY: cy + 120, targetX: singaporeCoords[2].x, targetY: singaporeCoords[2].y, x: cx + 240, y: cy + 120, r: 18 },
    { id: 'photo', label: 'SLR Cameras', origX: cx + 100, origY: cy + 140, targetX: singaporeCoords[6].x, targetY: singaporeCoords[6].y, x: cx + 100, y: cy + 140, r: 16 },
    { id: 'hokkien', label: 'Hokkien Dialect', origX: cx - 100, origY: cy + 140, targetX: singaporeCoords[0].x, targetY: singaporeCoords[0].y, x: cx - 100, y: cy + 140, r: 16 }
  ];

  storyLinks = [
    { source: 'tan', target: 'changi' },
    { source: 'lee', target: 'changi' },
    { source: 'may', target: 'tan' },
    { source: 'raj', target: 'lee' },
    { source: 'raj', target: 'photo' },
    { source: 'tan', target: 'hokkien' },
    { source: 'tan', target: 'lee' }
  ];
}

function animateSingaporeGraph() {
  if (!graphCtx) return;
  graphCtx.clearRect(0, 0, graphCanvas.width, graphCanvas.height);

  // Smoothly interpolate positions towards Singapore map outline when in Section 4 or higher
  const isMorphActive = currentSectionIndex >= 3;

  storyNodes.forEach(node => {
    const destX = isMorphActive ? node.targetX : node.origX;
    const destY = isMorphActive ? node.targetY : node.origY;

    node.x += (destX - node.x) * 0.05;
    node.y += (destY - node.y) * 0.05;
  });

  // Render links
  storyLinks.forEach(link => {
    const s = storyNodes.find(n => n.id === link.source);
    const t = storyNodes.find(n => n.id === link.target);

    if (s && t) {
      graphCtx.beginPath();
      graphCtx.moveTo(s.x, s.y);
      graphCtx.lineTo(t.x, t.y);

      if (currentSectionIndex >= 2) {
        graphCtx.strokeStyle = (s.id === 'tan' && t.id === 'lee') ? '#F4B400' : 'rgba(244, 180, 0, 0.25)';
        graphCtx.lineWidth = (s.id === 'tan' && t.id === 'lee') ? 3.5 : 1.5;
        if (s.id === 'tan' && t.id === 'lee') {
          graphCtx.shadowColor = '#F4B400';
          graphCtx.shadowBlur = 12;
        }
      } else {
        graphCtx.strokeStyle = 'rgba(18, 28, 42, 0.1)';
        graphCtx.lineWidth = 1;
        graphCtx.shadowBlur = 0;
      }
      graphCtx.stroke();
      graphCtx.shadowBlur = 0;
    }
  });

  // Render nodes
  storyNodes.forEach(node => {
    graphCtx.beginPath();
    graphCtx.arc(node.x, node.y, node.r, 0, Math.PI * 2);

    if (currentSectionIndex >= 2) {
      graphCtx.fillStyle = '#FFFFFF';
      graphCtx.strokeStyle = '#F4B400';
      graphCtx.lineWidth = 2.5;
      graphCtx.shadowColor = '#F4B400';
      graphCtx.shadowBlur = 10;
    } else {
      graphCtx.fillStyle = '#EFF4FF';
      graphCtx.strokeStyle = '#D8C3AD';
      graphCtx.lineWidth = 1.5;
      graphCtx.shadowBlur = 0;
    }

    graphCtx.fill();
    graphCtx.stroke();
    graphCtx.shadowBlur = 0;

    if (currentSectionIndex >= 1) {
      graphCtx.fillStyle = '#121C2A';
      graphCtx.font = 'bold 12px Inter';
      graphCtx.textAlign = 'center';
      graphCtx.fillText(node.label, node.x, node.y + node.r + 15);
    }
  });

  requestAnimationFrame(animateSingaporeGraph);
}

/* 2. Section Router & Progress Stepper */
function initSectionRouter() {
  const sections = document.querySelectorAll('.story-narrative-section');
  const pills = document.querySelectorAll('.progress-pill');
  const prevBtn = document.getElementById('btn-prev-story');
  const nextBtn = document.getElementById('btn-next-story');
  const label = document.getElementById('story-counter-label');

  function gotoSection(index) {
    if (index < 0 || index >= totalSections) return;
    currentSectionIndex = index;

    sections.forEach((sec, i) => {
      sec.classList.toggle('active', i === currentSectionIndex);
    });

    pills.forEach((pill, i) => {
      pill.classList.toggle('active', i === currentSectionIndex);
    });

    if (label) {
      label.textContent = `${currentSectionIndex + 1} / ${totalSections}`;
    }
  }

  pills.forEach((pill, i) => {
    pill.addEventListener('click', () => gotoSection(i));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => gotoSection(currentSectionIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => gotoSection(currentSectionIndex + 1));

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      gotoSection(currentSectionIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      gotoSection(currentSectionIndex - 1);
    }
  });

  // Wheel Navigation with Cooldown
  let isWheelCooling = false;
  window.addEventListener('wheel', (e) => {
    if (isWheelCooling) return;
    isWheelCooling = true;

    if (e.deltaY > 0) gotoSection(currentSectionIndex + 1);
    else if (e.deltaY < 0) gotoSection(currentSectionIndex - 1);

    setTimeout(() => { isWheelCooling = false; }, 650);
  });

  gotoSection(0);
}

/* 3. Growth Timeline Scrubber */
function initGrowthScrubber() {
  const slider = document.getElementById('growth-scrubber-input');
  const title = document.getElementById('growth-stage-title');
  const desc = document.getElementById('growth-stage-desc');

  if (!slider) return;

  const data = [
    { title: 'Day 1', text: 'Single isolated senior node (Uncle Tan)' },
    { title: 'Week 1', text: '12 Memory Nodes connected by Singapore trade histories' },
    { title: 'Month 1', text: '48 Connected Nodes — 5 senior clusters linked by Changi 1978' },
    { title: 'Month 6', text: 'Entire Vanguard AAC glowing in an interconnected Singapore Memory Web!' }
  ];

  slider.addEventListener('input', (e) => {
    const idx = parseInt(e.target.value);
    title.textContent = data[idx].title;
    desc.textContent = data[idx].text;
  });
}
