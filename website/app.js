/* SilverSpark Heritage Glow Dashboard Engine & Interactive Page Router */

document.addEventListener('DOMContentLoaded', () => {
  initPageRouter();
  initCaptureStorySimulator();
  initMemoryMapCanvas();
  initShaderCanvas();
});

/* 1. Seamless Page Router */
function initPageRouter() {
  const navLinks = document.querySelectorAll('.nav-link-item');
  const pageViews = document.querySelectorAll('.page-view-stage');
  const headerTitle = document.getElementById('current-page-title');
  const headerSub = document.getElementById('current-page-sub');

  const pageMeta = {
    'view-staff-dashboard': { title: 'Staff Morning Command Centre', sub: 'Vanguard AAC — Seating Floorplan & Auto-Discovered Sparks' },
    'view-capture-story': { title: 'Capture Story Memory Spark', sub: 'Record 30-Second Voice Story with Explicit Verbal Consent' },
    'view-memory-map': { title: 'Community Memory Map Engine', sub: 'Living Knowledge Graph Fine-Tuned for Singapore Vocational Histories' },
    'view-spark-detail': { title: 'Today\'s Spark Detail', sub: 'High-Impact Overlap Prompt Between Uncle Tan & Uncle Lee' },
    'view-tv-mode': { title: 'AAC 55" Ambient TV Mode Display', sub: 'Passive Ambient Prompt Screen for Seniors & Staff' },
    'view-whatsapp': { title: 'WhatsApp Communication Channels', sub: '10s Staff Voice Audio Briefings & 5:00 PM Family Update Stream' },
    'view-uncle-tan': { title: 'Senior Profile: Uncle Tan (87)', sub: '50-Year Navigation History, Explicit Consent & Vocational Tokens' },
    'view-marketplace': { title: 'Modular Extensions Marketplace', sub: 'Ecosystem Plugins: Welcome Spark, Volunteer Spark, Heritage Spark' },
    'view-shader': { title: 'Memory Shader Visual Engine', sub: 'Living Memory Constellation Canvas & Relationship Threads' }
  };

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.target;

      navLinks.forEach(l => l.classList.remove('active'));
      pageViews.forEach(v => v.classList.remove('active'));

      link.classList.add('active');
      const targetView = document.getElementById(targetId);
      if (targetView) targetView.classList.add('active');

      if (pageMeta[targetId] && headerTitle && headerSub) {
        headerTitle.textContent = pageMeta[targetId].title;
        headerSub.textContent = pageMeta[targetId].sub;
      }
    });
  });
}

/* 2. Voice Story Recorder Simulator */
function initCaptureStorySimulator() {
  const recordBtn = document.getElementById('btn-record-voice');
  const recordStatus = document.getElementById('voice-record-status');
  const consentBadge = document.getElementById('consent-status-badge');

  if (recordBtn) {
    recordBtn.addEventListener('click', () => {
      recordBtn.disabled = true;
      recordBtn.textContent = 'Recording 00:04...';
      if (recordStatus) recordStatus.textContent = 'Listening to Hokkien/English speech...';

      setTimeout(() => {
        recordBtn.disabled = false;
        recordBtn.textContent = '🎤 Record 30-Sec Memory';
        if (recordStatus) recordStatus.textContent = 'Speech Transcribed ➔ Extracted Tokens: Taxi Driver, Changi 1978';
        if (consentBadge) consentBadge.style.display = 'inline-flex';
      }, 2500);
    });
  }
}

/* 3. Community Memory Map Engine Canvas */
function initMemoryMapCanvas() {
  const canvas = document.getElementById('memory-map-graph-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 360;

  const nodes = [
    { id: 'tan', label: 'Uncle Tan (Taxi)', x: 180, y: 120, r: 24 },
    { id: 'lee', label: 'Uncle Lee (Welder)', x: 520, y: 120, r: 24 },
    { id: 'changi', label: 'Changi Airport 1978', x: 350, y: 70, r: 20 },
    { id: 'may', label: 'Aunty May (Laksa)', x: 260, y: 260, r: 18 },
    { id: 'raj', label: 'Uncle Raj (Physics)', x: 600, y: 240, r: 18 }
  ];

  const links = [
    { s: 'tan', t: 'changi' },
    { s: 'lee', t: 'changi' },
    { s: 'tan', t: 'lee' },
    { s: 'may', t: 'tan' },
    { s: 'raj', t: 'lee' }
  ];

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    links.forEach(l => {
      const s = nodes.find(n => n.id === l.s);
      const t = nodes.find(n => n.id === l.t);

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(t.x, t.y);
      ctx.strokeStyle = (l.s === 'tan' && l.t === 'lee') ? '#F59E0B' : 'rgba(18, 28, 42, 0.15)';
      ctx.lineWidth = (l.s === 'tan' && l.t === 'lee') ? 3.5 : 1.5;
      ctx.stroke();
    });

    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = (n.id === 'tan' || n.id === 'lee') ? '#FFFFFF' : '#EFF4FF';
      ctx.strokeStyle = (n.id === 'tan' || n.id === 'lee') ? '#F59E0B' : '#D8C3AD';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#121C2A';
      ctx.font = 'bold 12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y + n.r + 16);
    });
  }

  draw();
}

/* 4. Memory Shader Canvas */
function initShaderCanvas() {
  const canvas = document.getElementById('shader-ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 360;

  const particles = [];
  for (let i = 0; i < 35; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    });
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(245, 158, 11, ${0.2 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}
