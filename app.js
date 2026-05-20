/* ==========================================================================
   President Ho Chi Minh Tribute Site - Interactivity Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initFlagWave();
  initAmbientParticles();
  initTimelineScroll();
  initLotusCounter();
  initGuestbook();
  initAudioSynth();
});

/* ==========================================================================
   1. Language Handler
   ========================================================================== */
function initLanguage() {
  const langDropdown = document.getElementById('lang-dropdown');
  if (!langDropdown) return;
  
  const langBtn = document.getElementById('lang-btn');
  const langFlag = langBtn.querySelector('.current-lang-flag');
  const langName = langBtn.querySelector('.current-lang-name');
  const langItems = langDropdown.querySelectorAll('.lang-dropdown-menu li');
  const htmlEl = document.documentElement;

  const flagMap = {
    vi: '🇻🇳',
    en: '🇬🇧',
    fr: '🇫🇷',
    zh: '🇨🇳'
  };

  const nameMap = {
    vi: 'VI',
    en: 'EN',
    fr: 'FR',
    zh: 'ZH'
  };

  const nameInput = document.getElementById('visitor-name');
  const messageInput = document.getElementById('visitor-message');

  const placeholders = {
    vi: {
      name: "Nguyễn Văn A...",
      message: "Đời đời nhớ ơn Chủ tịch Hồ Chí Minh vĩ đại..."
    },
    en: {
      name: "John Doe / Organization...",
      message: "Forever grateful to the great President Ho Chi Minh..."
    },
    fr: {
      name: "Jean Dupont / Organisation...",
      message: "Reconnaissance éternelle au grand Président Ho Chi Minh..."
    },
    zh: {
      name: "张三 / 单位...",
      message: "伟大的胡志明主席永垂不朽..."
    }
  };

  function setLanguage(lang) {
    htmlEl.setAttribute('lang', lang);
    localStorage.setItem('tribute-lang', lang);
    
    // Update button text and flag
    if (langFlag) langFlag.textContent = flagMap[lang] || '🇻🇳';
    if (langName) langName.textContent = nameMap[lang] || 'VI';

    // Update active class in menu
    langItems.forEach(item => {
      const isSelected = item.getAttribute('data-lang') === lang;
      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    // Update placeholders
    if (nameInput && messageInput && placeholders[lang]) {
      nameInput.placeholder = placeholders[lang].name;
      messageInput.placeholder = placeholders[lang].message;
    }
  }

  // Retrieve saved language preference or default to Vietnamese ('vi')
  let currentLang = localStorage.getItem('tribute-lang') || 'vi';
  setLanguage(currentLang);

  // Toggle dropdown on click
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langDropdown.classList.contains('open');
    langDropdown.classList.toggle('open', !isOpen);
    langBtn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
  });

  // Handle item click
  langItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const selectedLang = item.getAttribute('data-lang');
      setLanguage(selectedLang);
      langDropdown.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close dropdown on click outside
  document.addEventListener('click', (e) => {
    if (!langDropdown.contains(e.target)) {
      langDropdown.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   2. Realistic SVG Flag Wave Animation
   ========================================================================== */
function initFlagWave() {
  const turbulence = document.querySelector('feTurbulence');
  if (!turbulence) return;

  let baseValX = 0.015;
  let baseValY = 0.04;
  let frame = 0;

  function animateFlag() {
    frame += 0.02;
    // Animate base frequency values in small oscillations to simulate wind flow
    const currentX = baseValX + Math.sin(frame * 0.5) * 0.003;
    const currentY = baseValY + Math.cos(frame * 0.8) * 0.005;

    turbulence.setAttribute('baseFrequency', `${currentX} ${currentY}`);
    requestAnimationFrame(animateFlag);
  }

  // Only run wave animation if user doesn't prefer reduced motion
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animateFlag();
  }
}

/* ==========================================================================
   3. Ambient Canvas Particles (Lotus Petals & Gold Stars)
   ========================================================================== */
function initAmbientParticles() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  const maxParticles = 40;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = Math.random() * 8 + 4;
      this.speedY = -(Math.random() * 0.8 + 0.4);
      this.speedX = Math.random() * 0.6 - 0.3;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.type = Math.random() > 0.5 ? 'petal' : 'star';
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() * 0.02 - 0.01);
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.01) * 0.1; // Gentle sway
      this.rotation += this.rotationSpeed;

      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.alpha;

      if (this.type === 'petal') {
        // Draw soft pink lotus petal shape
        ctx.fillStyle = '#ffb6c1';
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.quadraticCurveTo(this.size * 0.6, -this.size * 0.2, 0, this.size);
        ctx.quadraticCurveTo(-this.size * 0.6, -this.size * 0.2, 0, -this.size);
        ctx.fill();
      } else {
        // Draw soft gold star/sparkle
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          ctx.lineTo(0, -this.size);
          ctx.rotate(Math.PI / 2);
          ctx.lineTo(0, -this.size * 0.25);
          ctx.rotate(Math.PI / 2);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Populate particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(render);
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render();
  }
}

/* ==========================================================================
   4. Scroll Animation Fallback (IntersectionObserver)
   ========================================================================== */
function initTimelineScroll() {
  // If native scroll-driven animations are supported, let CSS handle it
  if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    return;
  }

  // Fallback for older browsers / Firefox
  const items = document.querySelectorAll('.timeline-item');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -15% 0px', // Trigger slightly before center
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target.querySelector('.timeline-card');
        const dot = entry.target.querySelector('.timeline-dot');
        if (card) card.classList.add('active');
        if (dot) dot.classList.add('active');
      }
    });
  }, observerOptions);

  items.forEach(item => observer.observe(item));
}

/* ==========================================================================
   5. Interactive Lotus Counter & Animations
   ========================================================================== */
function initLotusCounter() {
  const triggerEl = document.getElementById('lotus-button-trigger');
  const counterEl = document.getElementById('lotus-counter');
  if (!triggerEl || !counterEl) return;

  const storageKey = 'lotus-offers-count';
  
  // Base counter offset (Uncle Ho's birthday digits: 1,905,051)
  let count = parseInt(localStorage.getItem(storageKey)) || 1905051;
  counterEl.textContent = count.toLocaleString('vi-VN');

  triggerEl.addEventListener('click', (e) => {
    count++;
    localStorage.setItem(storageKey, count);
    
    // Bump number with spring animation
    counterEl.textContent = count.toLocaleString('vi-VN');
    counterEl.classList.add('counter-bump');
    setTimeout(() => counterEl.classList.remove('counter-bump'), 150);

    // Create floating petals escaping from clicked point
    createFloatingPetals(e);
  });

  function createFloatingPetals(e) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const area = document.querySelector('.lotus-animation-area');
    const rect = area.getBoundingClientRect();
    
    // Get click coords relative to container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = ['#ffb6c1', '#ffc0cb', '#ff69b4', '#ffd700'];

    for (let i = 0; i < 8; i++) {
      const petal = document.createElement('div');
      petal.className = 'floating-petal';
      
      const size = Math.random() * 12 + 8;
      const dx = (Math.random() - 0.5) * 200; // random flight width
      const dy = -(Math.random() * 150 + 100); // fly upwards
      const rot = Math.random() * 360 + 180;
      const scale = Math.random() * 0.5 + 0.5;

      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      petal.style.borderRadius = '50% 0 50% 50%'; // teardrop petal shape
      petal.style.transform = 'rotate(-45deg)';
      petal.style.left = `${x}px`;
      petal.style.top = `${y}px`;
      
      // Pass custom variables to CSS keyframes
      petal.style.setProperty('--dx', `${dx}px`);
      petal.style.setProperty('--dy', `${dy}px`);
      petal.style.setProperty('--rot', `${rot}deg`);
      petal.style.setProperty('--scale', scale);

      area.appendChild(petal);

      // Clean up DOM after animation completes
      setTimeout(() => petal.remove(), 3000);
    }
  }
}

/* ==========================================================================
   6. Guestbook reflections board
   ========================================================================== */
function initGuestbook() {
  const form = document.getElementById('tribute-form');
  const tributesList = document.getElementById('tributes-list');
  if (!form || !tributesList) return;

  const storageKey = 'tributes-messages';

  // Default initial respect reflections (bilingual)
  const defaultTributes = [
    {
      name: "Trần Minh Quân (Hà Nội)",
      messageVi: "Đời đời nhớ ơn Bác Hồ vĩ đại! Thế hệ trẻ hôm nay xin hứa sẽ nỗ lực dựng xây nước Việt Nam đàng hoàng hơn, to đẹp hơn như sinh thời Bác hằng mong mỏi.",
      messageEn: "Forever grateful to Uncle Ho! Today's young generation promises to build a more prosperous and beautiful Vietnam as he always desired.",
      messageFr: "Reconnaissance éternelle à l'Oncle Ho ! La jeune génération d'aujourd'hui s'engage à construire un Vietnam plus prospère et plus beau, comme il l'a toujours souhaité.",
      messageZh: "永远缅怀伟大的胡伯伯！今天的年轻一代发誓将努力建设一个更加繁荣美丽的越南，正如他生前所期盼的那样。",
      date: "19/05/2026"
    },
    {
      name: "Nguyễn Thị Mai (TP. Hồ Chí Minh)",
      messageVi: "Nhân kỷ niệm sinh nhật Bác, kính dâng Người đóa sen thơm ngát lòng biết ơn sâu sắc về cuộc đời hy sinh cao cả vì độc lập nước nhà.",
      messageEn: "On Uncle Ho's birthday, offering a fragrant lotus with deep gratitude for his noble life of sacrifice for our national independence.",
      messageFr: "À l'occasion de l'anniversaire de l'Oncle Ho, nous lui offrons un lotus parfumé avec une profonde gratitude pour sa noble vie de sacrifice pour l'indépendance nationale.",
      messageZh: "在胡伯伯诞辰之际，敬献一朵芬芳的荷花，对为国家独立奉献一生的伟人表达深切的感激。",
      date: "19/05/2026"
    },
    {
      name: "Lê Hoài Nam (Đà Nẵng)",
      messageVi: "Lối sống giản dị bên nhà sàn gỗ và đôi dép cao su của Bác mãi là tấm gương đạo đức sáng ngời cho muôn đời sau noi theo.",
      messageEn: "Uncle Ho's simple life in the wooden stilt house and rubber sandals remains a shining moral example for generations to follow.",
      messageFr: "La vie simple de l'Oncle Ho dans la maison sur pilotis en bois et les sandales en caoutchouc reste un exemple moral brillant pour les générations futures.",
      messageZh: "胡伯伯在木质吊脚楼里的简朴生活和橡胶凉鞋，永远是后代子孙学习的光辉道德模范。",
      date: "18/05/2026"
    }
  ];

  function getSavedTributes() {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : defaultTributes;
  }

  function saveTribute(tribute) {
    const list = getSavedTributes();
    list.unshift(tribute); // Add new tribute to top
    localStorage.setItem(storageKey, JSON.stringify(list));
  }

  function displayTributes() {
    tributesList.innerHTML = '';
    const tributes = getSavedTributes();

    tributes.forEach(t => {
      const el = document.createElement('div');
      el.className = 'tribute-item';
      
      // Determine time
      const dateText = t.date;

      el.innerHTML = `
        <div class="tribute-meta">
          <span class="tribute-meta-name">${escapeHTML(t.name)}</span>
          <span class="tribute-meta-date">${dateText}</span>
        </div>
        <div class="tribute-msg">
          <span class="lang-vi">${escapeHTML(t.messageVi || t.message)}</span>
          <span class="lang-en">${escapeHTML(t.messageEn || t.message)}</span>
          <span class="lang-fr">${escapeHTML(t.messageFr || t.messageEn || t.message)}</span>
          <span class="lang-zh">${escapeHTML(t.messageZh || t.messageEn || t.message)}</span>
        </div>
      `;
      tributesList.appendChild(el);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('visitor-name');
    const msgInput = document.getElementById('visitor-message');

    if (!nameInput.value.trim() || !msgInput.value.trim()) return;

    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    const newTribute = {
      name: nameInput.value.trim(),
      message: msgInput.value.trim(),
      messageVi: msgInput.value.trim(),
      messageEn: msgInput.value.trim(),
      messageFr: msgInput.value.trim(),
      messageZh: msgInput.value.trim(),
      date: formattedDate
    };

    saveTribute(newTribute);
    displayTributes();

    // Reset inputs
    nameInput.value = '';
    msgInput.value = '';
  });

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  displayTributes();
}

/* ==========================================================================
   7. Web Audio API bamboo flute synthesizer
   ========================================================================== */
function initAudioSynth() {
  const musicToggleBtn = document.getElementById('music-toggle');
  if (!musicToggleBtn) return;

  let audioCtx = null;
  let isPlaying = false;
  let synthTimeout = null;
  let currentNoteIndex = 0;

  // Traditional Vietnamese pentatonic scale notes (C key)
  // C4, D4, F4, G4, A4, C5, D5, F5, G5, A5
  const scale = [
    261.63, // C4
    293.66, // D4
    349.23, // F4
    392.00, // G4
    440.00, // A4
    523.25, // C5
    587.33, // D5
    698.46, // F5
    783.99, // G5
    880.00  // A5
  ];

  // A soft, serene traditional-style melody sequence (indices in the scale)
  // Note durations in beats (1 beat = 0.6 seconds / 100bpm)
  const melody = [
    { note: 4, dur: 2 }, // A4
    { note: 5, dur: 1 }, // C5
    { note: 6, dur: 1 }, // D5
    { note: 7, dur: 2 }, // F5
    { note: 6, dur: 2 }, // D5
    { note: 5, dur: 2 }, // C5
    { note: 4, dur: 2 }, // A4
    { note: 3, dur: 4 }, // G4
    
    { note: 2, dur: 2 }, // F4
    { note: 3, dur: 1 }, // G4
    { note: 4, dur: 1 }, // A4
    { note: 5, dur: 2 }, // C5
    { note: 3, dur: 2 }, // G4
    { note: 4, dur: 2 }, // A4
    { note: 2, dur: 2 }, // F4
    { note: 1, dur: 4 }  // D4
  ];

  function createAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }

  function playFluteNote(frequency, duration) {
    if (!audioCtx || audioCtx.state === 'suspended') return;

    const time = audioCtx.currentTime;
    
    // Main tone oscillator (Triangle wave gives a nice woody/hollow flute tone)
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, time);

    // Subtle breathing noise element
    const bufferSize = audioCtx.sampleRate * 0.2;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(frequency, time);
    noiseFilter.Q.setValueAtTime(3, time);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.015, time); // Very quiet breath overlay
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    // Vibrato LFO (low-frequency oscillator) to add life to the note
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.setValueAtTime(5.5, time); // 5.5Hz vibrato
    lfoGain.gain.setValueAtTime(2.5, time); // vibrato depth
    
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Envelope Generator (Gain node with ADSR)
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, time);
    // Soft attack (0.15s) for flute breath-in
    gainNode.gain.linearRampToValueAtTime(0.18, time + 0.15);
    // Slow decay (0.2s)
    gainNode.gain.exponentialRampToValueAtTime(0.12, time + 0.35);
    // Sustain for note duration
    gainNode.gain.setValueAtTime(0.12, time + duration - 0.15);
    // Soft release (0.15s)
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);

    // Main Lowpass filter to warm up the tone
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(frequency * 2.2, time);

    // Feedback Delay / Reverb Node (creates serene pagoda atmosphere)
    const delay = audioCtx.createDelay();
    delay.delayTime.setValueAtTime(0.4, time); // 400ms delay time
    const delayGain = audioCtx.createGain();
    delayGain.gain.setValueAtTime(0.35, time); // feedback volume
    
    // Connect nodes
    osc.connect(gainNode);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(gainNode);
    
    gainNode.connect(filter);
    
    // Wire up delay feedback loop
    filter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(delay);
    
    // Route both clean and delayed sound to speakers
    filter.connect(audioCtx.destination);
    delayGain.connect(audioCtx.destination);

    // Play
    osc.start(time);
    lfo.start(time);
    noise.start(time);
    
    // Stop oscillators
    osc.stop(time + duration);
    lfo.stop(time + duration);
    noise.stop(time + duration);
  }

  function playNextMelodyStep() {
    if (!isPlaying) return;

    const beatDuration = 0.6; // 0.6 seconds per beat (100 bpm)
    const item = melody[currentNoteIndex];
    const freq = scale[item.note];
    const duration = item.dur * beatDuration;

    playFluteNote(freq, duration - 0.05); // slight gap between notes for articulation

    currentNoteIndex = (currentNoteIndex + 1) % melody.length;
    
    // Schedule next note
    synthTimeout = setTimeout(playNextMelodyStep, duration * 1000);
  }

  function toggleMusic() {
    if (!audioCtx) {
      createAudioContext();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (isPlaying) {
      isPlaying = false;
      clearTimeout(synthTimeout);
      musicToggleBtn.classList.remove('music-playing');
    } else {
      isPlaying = true;
      currentNoteIndex = 0;
      musicToggleBtn.classList.add('music-playing');
      playNextMelodyStep();
    }
  }

  musicToggleBtn.addEventListener('click', toggleMusic);

  // Autoplay music on the user's first click/touch anywhere on the document to bypass browser restrictions
  function startMusicOnInteraction() {
    if (!isPlaying) {
      toggleMusic();
    }
    // Remove listeners once activated
    document.removeEventListener('click', startMusicOnInteraction);
    document.removeEventListener('touchstart', startMusicOnInteraction);
  }
  document.addEventListener('click', startMusicOnInteraction);
  document.addEventListener('touchstart', startMusicOnInteraction);
}
