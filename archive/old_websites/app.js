/* SilverSpark Interactive Documentary & Product Demo JavaScript Logic */

document.addEventListener('DOMContentLoaded', () => {
  initDocumentaryScroll();
  initInvisibleRoom();
  initCommunityMemoryCanvas();
  initSparkEngine();
  initKnowledgeTimeline();
  initDemoSuiteModal();
});

/* 1. Scroll-driven Navigation & Visibility Tracking */
function initDocumentaryScroll() {
  const sections = document.querySelectorAll('.documentary-section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* 2. Scene 2: Invisible Room Hover/Click Mechanics */
function initInvisibleRoom() {
  const tableCards = document.querySelectorAll('.table-card');
  tableCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const overlay = card.querySelector('.invisible-identity-overlay');
      if (overlay) {
        overlay.style.borderColor = '#F59E0B';
        overlay.style.boxShadow = '0 0 15px rgba(245, 158, 11, 0.3)';
      }
    });
  });
}

/* 3. Scene 5 Centerpiece: Interactive 2D Canvas Memory Map */
let canvas, ctx;
let nodes = [];
let links = [];
let hoveredNode = null;
let activeFilter = 'all';

function initCommunityMemoryCanvas() {
  canvas = document.getElementById('memory-network-canvas');
  if (!canvas) return;

  ctx = canvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Initialize Memory Nodes (Seniors & Knowledge Attributes)
  nodes = [
    // Senior Nodes
    { id: 'tan', name: 'Uncle Tan', type: 'senior', x: 220, y: 180, radius: 24, role: 'Ex-Taxi Driver', era: 'Changi 1978', bio: 'Navigated Singapore for 50 years before GPS existed.' },
    { id: 'lee', name: 'Uncle Lee', type: 'senior', x: 540, y: 180, radius: 24, role: 'Ex-Welder', era: 'Changi T1 1978', bio: 'Helped construct Terminal 1 runway in 1978.' },
    { id: 'may', name: 'Aunty May', type: 'senior', x: 380, y: 380, radius: 24, role: 'Kampong Cook', era: 'Peranakan 1965', bio: 'Master of authentic Nonya laksa and kampong cuisine.' },
    { id: 'raj', name: 'Uncle Raj', type: 'senior', x: 740, y: 280, radius: 24, role: 'Science Teacher', era: 'Orchids 1970s', bio: 'Retired secondary school physics teacher & orchid hybridizer.' },
    { id: 'lim', name: 'Mr. Lim', type: 'senior', x: 180, y: 380, radius: 22, role: 'Bus Captain', era: 'Route 170 1975', bio: 'Drove daily bus routes between JB and Johore.' },

    // Attribute Nodes
    { id: 'v1', name: 'Taxi Navigation', type: 'vocation', x: 140, y: 100, radius: 14 },
    { id: 'v2', name: 'Changi Airport 1978', type: 'era', x: 380, y: 120, radius: 16 },
    { id: 'v3', name: 'Structural Welding', type: 'vocation', x: 620, y: 100, radius: 14 },
    { id: 'v4', name: 'Kampong Recipes', type: 'passion', x: 280, y: 450, radius: 14 },
    { id: 'v5', name: 'Teochew Dialect', type: 'language', x: 480, y: 440, radius: 14 },
    { id: 'v6', name: 'Hokkien Songs', type: 'language', x: 260, y: 280, radius: 14 },
    { id: 'v7', name: 'Orchid Breeding', type: 'passion', x: 800, y: 180, radius: 14 },
    { id: 'v8', name: 'SLR Cameras', type: 'passion', x: 620, y: 380, radius: 14 },
  ];

  links = [
    { source: 'tan', target: 'v1' },
    { source: 'tan', target: 'v2' },
    { source: 'tan', target: 'v6' },
    { source: 'lee', target: 'v2' },
    { source: 'lee', target: 'v3' },
    { source: 'lee', target: 'v8' },
    { source: 'may', target: 'v4' },
    { source: 'may', target: 'v5' },
    { source: 'raj', target: 'v7' },
    { source: 'raj', target: 'v8' },
    { source: 'lim', target: 'v1' },
    { source: 'tan', target: 'lee', golden: true } // Golden Spark Link!
  ];

  // Mouse Interaction
  canvas.addEventListener('mousemove', handleCanvasMouseMove);
  canvas.addEventListener('click', handleCanvasClick);

  // Filter Chips
  const filterChips = document.querySelectorAll('.filter-chip');
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
    });
  });

  requestAnimationFrame(drawMemoryCanvas);
}

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}

function drawMemoryCanvas() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw Links
  links.forEach(link => {
    const sNode = nodes.find(n => n.id === link.source);
    const tNode = nodes.find(n => n.id === link.target);

    if (sNode && tNode) {
      ctx.beginPath();
      ctx.moveTo(sNode.x, sNode.y);
      ctx.lineTo(tNode.x, tNode.y);

      if (link.golden) {
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 12;
      } else {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  });

  // Draw Nodes
  nodes.forEach(node => {
    const isHovered = hoveredNode === node;

    // Filter Highlight
    let isVisible = activeFilter === 'all' || node.type === activeFilter || node.type === 'senior';
    ctx.globalAlpha = isVisible ? 1.0 : 0.25;

    ctx.beginPath();
    ctx.arc(node.x, node.y, isHovered ? node.radius + 4 : node.radius, 0, Math.PI * 2);

    if (node.type === 'senior') {
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = isHovered ? 3 : 2;
    } else {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
      ctx.lineWidth = 1;
    }

    ctx.fill();
    ctx.stroke();

    // Node Label
    ctx.fillStyle = isHovered ? '#F59E0B' : '#F8FAFC';
    ctx.font = node.type === 'senior' ? 'bold 12px Inter' : '11px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(node.name, node.x, node.y + node.radius + 16);

    ctx.globalAlpha = 1.0;
  });

  requestAnimationFrame(drawMemoryCanvas);
}

function handleCanvasMouseMove(e) {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  hoveredNode = nodes.find(node => {
    const dx = mouseX - node.x;
    const dy = mouseY - node.y;
    return Math.sqrt(dx * dx + dy * dy) < node.radius;
  });

  canvas.style.cursor = hoveredNode ? 'pointer' : 'default';
}

function handleCanvasClick() {
  if (hoveredNode && hoveredNode.type === 'senior') {
    openSeniorModal(hoveredNode);
  }
}

function openSeniorModal(senior) {
  const modal = document.getElementById('senior-modal');
  if (!modal) return;

  document.getElementById('modal-senior-name').textContent = senior.name;
  document.getElementById('modal-senior-role').textContent = senior.role;
  document.getElementById('modal-senior-bio').textContent = senior.bio;
  document.getElementById('modal-senior-era').textContent = senior.era;

  modal.classList.add('open');
}

/* 4. Scene 6: Spark Engine Match Simulator */
function initSparkEngine() {
  const btn = document.getElementById('trigger-spark-btn');
  const resultCard = document.getElementById('spark-result-card');
  const loader = document.getElementById('spark-searching-loader');

  if (!btn) return;

  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Scanning Community Memory...';
    if (loader) loader.style.display = 'block';
    if (resultCard) resultCard.style.display = 'none';

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = '⚡ Generate Today\'s Spark';
      if (loader) loader.style.display = 'none';
      if (resultCard) {
        resultCard.style.display = 'block';
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 1800);
  });
}

/* 5. Scene 8: Knowledge Timeline Slider */
function initKnowledgeTimeline() {
  const slider = document.getElementById('timeline-range-input');
  const label = document.getElementById('timeline-stage-label');
  const countLabel = document.getElementById('node-count-label');

  if (!slider) return;

  const stages = [
    { name: 'Day 1', nodes: '1 Senior Node (Uncle Tan)', text: 'Single isolated memory node.' },
    { name: 'Week 1', nodes: '12 Memory Nodes', text: 'Vocational roles attached.' },
    { name: 'Month 1', nodes: '48 Interconnected Nodes', text: '5 senior clusters linked by Changi history.' },
    { name: 'Month 6', nodes: '240+ Community Memory Map', text: 'Entire AAC transformed into an active knowledge web!' }
  ];

  slider.addEventListener('input', (e) => {
    const idx = parseInt(e.target.value);
    label.textContent = stages[idx].name;
    countLabel.textContent = `${stages[idx].nodes} — ${stages[idx].text}`;
  });
}

/* 6. Live Interactive Demo Suite Modal */
function initDemoSuiteModal() {
  const launchBtns = document.querySelectorAll('.btn-launch-demo');
  const modal = document.getElementById('demo-suite-modal');
  const closeBtn = document.getElementById('close-demo-modal-btn');
  const tabBtns = document.querySelectorAll('.demo-tab-btn');
  const tabViews = document.querySelectorAll('.demo-tab-view');

  launchBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (modal) modal.classList.remove('open');
    });
  }

  tabBtns.forEach(tab => {
    tab.addEventListener('click', () => {
      tabBtns.forEach(t => t.classList.remove('active'));
      tabViews.forEach(v => v.style.display = 'none');

      tab.classList.add('active');
      const viewId = tab.dataset.view;
      const targetView = document.getElementById(viewId);
      if (targetView) targetView.style.display = 'block';
    });
  });
}

function closeSeniorModal() {
  const modal = document.getElementById('senior-modal');
  if (modal) modal.classList.remove('open');
}
