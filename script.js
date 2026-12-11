// ==========================================
// 1. تاريخ بداية صداقتكم (مظبوط على 9 سنين و8 شهور و29 يوم اعتباراً من 11 ديسمبر 2026)
// ==========================================
const FRIENDSHIP_START_DATE = '2017-03-12';

function updateFriendshipCounter() {
  const start = new Date(FRIENDSHIP_START_DATE + 'T00:00:00');
  const now = new Date();

  if (isNaN(start.getTime()) || now < start) return;

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const yearsEl = document.getElementById('years-count');
  const monthsEl = document.getElementById('months-count');
  const daysEl = document.getElementById('days-count');
  const labelEl = document.getElementById('friendship-start-label');

  if (yearsEl) yearsEl.textContent = Math.max(0, years);
  if (monthsEl) monthsEl.textContent = Math.max(0, months);
  if (daysEl) daysEl.textContent = Math.max(0, days);

  if (labelEl) {
    const formattedDate = start.toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    labelEl.textContent = `من ${formattedDate} وإحنا مكملين سوا`;
  }
}

updateFriendshipCounter();

// ==========================================
// 2. القائمة الفعلية لـ 20 صورة و13 فيديو الموجودين في الفولدرات دلوقتي
// ==========================================
const memoriesData = [
  // الصور (1.jpg - 20.jpg)
  { type: 'photo', src: 'images/19.jpg', caption: 'أحلى بداية لأحلى صحوبية ✨' },
  { type: 'photo', src: 'images/1.jpg', caption: 'يوم مستحيل يتنسي 🤍' },
  { type: 'photo', src: 'images/3.jpg', caption: 'Best Vibes Only 🌸' },
  { type: 'photo', src: 'images/9.jpg', caption: 'ضحكة من القلب ✨' },
  { type: 'photo', src: 'images/5.jpg', caption: 'مفيش حلاوه كده🫶' },
  { type: 'photo', src: 'images/6.jpg', caption: ' اجمل حاجه في حياتي🤍' },
  { type: 'photo', src: 'images/7.jpg', caption: 'Always & Forever ✨' },
  { type: 'photo', src: 'images/8.jpg', caption: 'لقطة بتفرحني كل ما أشوفها 🌸' },
  { type: 'photo', src: 'images/4.jpg', caption: 'أحلى صحبة في الدنيا 🤍' },
  { type: 'photo', src: 'images/10.jpg', caption: 'يوم جميل بوجودك ✨' },
  { type: 'photo', src: 'images/11.jpg', caption: 'طاقة حلوة مش بتخلص 💫' },
  { type: 'photo', src: 'images/12.jpg', caption: 'من أحلى الصور لينا 📸' },
  { type: 'photo', src: 'images/13.jpg', caption: 'دايماً مع بعض 🤍' },
  { type: 'photo', src: 'images/14.jpg', caption: 'لحظة بسيطة بس بـ 100 ذكرى ✨' },
  { type: 'photo', src: 'images/15.jpg', caption: 'أحلى ذكرياتنا مع بعض 🌸' },
  { type: 'photo', src: 'images/16.jpg', caption: 'ذكرى جديدة بتكمل حكايتنا ✨' },
  { type: 'photo', src: 'images/17.jpg', caption: 'أجمل مومنتس مع بعض 🤍' },
  { type: 'photo', src: 'images/18.jpg', caption: 'تفاصيل صغيرة بس غالية أوي 🌸' },
  { type: 'photo', src: 'images/2.jpg', caption: 'ضحكة وراحة بال سوا 🫶' },
  { type: 'photo', src: 'images/20.jpg', caption: 'من أحلى صورنا على الإطلاق ✨' },

  // الفيديوهات (v1.mp4 - v13.mp4)
  { type: 'video', src: 'videos/v1.mp4', caption: 'مزه مزه يعني😂🤍' },
  { type: 'video', src: 'videos/v2.mp4', caption: 'احلى ما في حياتي 🎥' },
  { type: 'video', src: 'videos/v3.mp4', caption: 'أحلى مومنتس مع بعض ✨' },
  { type: 'video', src: 'videos/v4.mp4', caption: 'فيديو بيجيبلي ابتسامة على طول 🤍' },
  { type: 'video', src: 'videos/v5.mp4', caption: 'أحلى لمّة وصحبة 🌸' },
  { type: 'video', src: 'videos/v6.mp4', caption: 'ذكريات متحركة بتفرح القلب 🎥' },
  { type: 'video', src: 'videos/v7.mp4', caption: 'أجمل أيامنا مع بعض ✨' },
  { type: 'video', src: 'videos/v8.mp4', caption: 'لقطة مش بتتنسي أبدًا 🫶' },
  { type: 'video', src: 'videos/v9.mp4', caption: 'فيديو من القلب ليكي 🤍' },
  { type: 'video', src: 'videos/v10.mp4', caption: 'أحلى ضحكة في الدنيا 😂' },
  { type: 'video', src: 'videos/v11.mp4', caption: 'Best Memories Ever 🌟' },
  { type: 'video', src: 'videos/v12.mp4', caption: 'لحظاتنا الحلوة سوا ✨' },
  { type: 'video', src: 'videos/v13.mp4', caption: 'ختامها مسك مع أحلى ذكرى 🎂' }
];

// ==========================================
// 3. تشغيل شاشة الهدية، المؤثر الاحتفالي، والموسيقى
// ==========================================
const welcomeScreen = document.getElementById('welcome-screen');
const openGiftBtn = document.getElementById('open-gift-btn');
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const musicStatus = document.getElementById('music-status');

function spawnCelebrationPieces(count = 500, isTapBurst = false) {
  const layer = document.createElement('div');
  layer.className = 'celebration-layer';
  layer.setAttribute('aria-hidden', 'true');

  const confettiColors = ['#cd5a67', '#d67b83', '#d4a373', '#eda59e', '#b56576', '#f4a261', '#e76f51'];
  const heartEmojis = ['🤍', '✨', '🌸', '💖'];
  let maxDurationMs = 3000;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    const isHeart = i % 3 === 0;
    const durationSec = isTapBurst
      ? (2.0 + Math.random() * 1.1).toFixed(2)
      : (3.1 + Math.random() * 1.6).toFixed(2);
    const delaySec = isTapBurst
      ? (Math.random() * 0.3).toFixed(2)
      : (Math.random() * 1.05).toFixed(2);
    const driftPx = `${Math.round((Math.random() - 0.5) * (isTapBurst ? 95 : 125))}px`;
    const spinDeg = `${Math.round((Math.random() > 0.5 ? 1 : -1) * (190 + Math.random() * 270))}deg`;

    piece.className = `celebration-piece ${isHeart ? 'celebration-heart' : 'celebration-confetti'}`;
    piece.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
    piece.style.setProperty('--fall-duration', `${durationSec}s`);
    piece.style.setProperty('--drift-x', driftPx);
    piece.style.setProperty('--spin', spinDeg);
    piece.style.animationDelay = `${delaySec}s`;

    if (isHeart) {
      piece.textContent = heartEmojis[i % heartEmojis.length];
      piece.style.setProperty('--heart-size', `${Math.round((isTapBurst ? 14 : 16) + Math.random() * 7)}px`);
    } else {
      piece.style.setProperty('--piece-size', `${Math.round((isTapBurst ? 8 : 9) + Math.random() * 6)}px`);
      piece.style.setProperty('--piece-color', confettiColors[i % confettiColors.length]);
    }

    const totalMs = Math.ceil((parseFloat(durationSec) + parseFloat(delaySec)) * 1000) + 300;
    if (totalMs > maxDurationMs) maxDurationMs = totalMs;

    layer.appendChild(piece);
  }

  document.body.appendChild(layer);

  setTimeout(() => {
    layer.remove();
  }, maxDurationMs);
}

// نزول وفير ومبهج مع أي ضغطة على أي حاجة في الشاشة بعد فتح الهدية
document.addEventListener('pointerdown', (event) => {
  if (welcomeScreen && !welcomeScreen.classList.contains('hidden')) return;
  if (event.button !== undefined && event.button !== 0) return;
  spawnCelebrationPieces(500, true);
});

function setMusicUI(isPlaying) {
  if (!musicBtn || !musicStatus) return;
  musicStatus.textContent = isPlaying ? 'Pause Music' : 'Play Music';
  musicBtn.classList.toggle('playing', isPlaying);
}

if (openGiftBtn && welcomeScreen) {
  openGiftBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('hidden');
    spawnCelebrationPieces(500, false);
    if (bgMusic) {
      if (musicBtn) musicBtn.style.display = 'inline-block';
      bgMusic.play().then(() => setMusicUI(true)).catch(() => setMusicUI(false));
    }
  });
}

if (bgMusic && musicBtn) {
  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().then(() => setMusicUI(true)).catch(() => setMusicUI(false));
    } else {
      bgMusic.pause();
      setMusicUI(false);
    }
  });
}

// ==========================================
// 4. عرض المعرض والفلترة (صور / فيديوهات)
// ==========================================
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const photoItems = memoriesData.filter(item => item.type === 'photo');

function renderGallery(filter = 'all') {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = '';

  const filtered = memoriesData.filter(item =>
    filter === 'all' ? true : item.type === filter
  );

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'memory-card';

    if (item.type === 'photo') {
      const photoIndex = photoItems.findIndex(p => p.src === item.src);
      card.innerHTML = `
        <div class="media-wrapper" onclick="openLightbox(${photoIndex})">
          <img src="${item.src}" alt="${item.caption}" loading="lazy" />
          <span class="media-type-badge">📸 Photo</span>
        </div>
        <div class="memory-caption">${item.caption}</div>
      `;
    } else {
      card.innerHTML = `
        <div class="media-wrapper">
          <video src="${item.src}" controls playsinline preload="metadata"></video>
          <span class="media-type-badge">🎥 Video</span>
        </div>
        <div class="memory-caption">${item.caption}</div>
      `;
    }

    galleryGrid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

// ==========================================
// 5. كروت الرسائل التفاعلية + Lightbox مع Next / Prev
// ==========================================
function toggleCard(cardElement) {
  cardElement.classList.toggle('opened');
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
let currentPhotoIndex = 0;

function renderLightboxPhoto() {
  if (!photoItems.length || !lightboxImg) return;
  const current = photoItems[currentPhotoIndex];
  lightboxImg.src = current.src;
  lightboxImg.alt = current.caption;
  if (lightboxCaption) lightboxCaption.textContent = current.caption;
  if (lightboxCounter) lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photoItems.length}`;
}

function openLightbox(index) {
  if (index < 0 || !photoItems.length || !lightbox) return;
  currentPhotoIndex = index;
  renderLightboxPhoto();
  lightbox.classList.add('active');
}

function navigatePhoto(step, event) {
  if (event) event.stopPropagation();
  if (!photoItems.length) return;
  currentPhotoIndex = (currentPhotoIndex + step + photoItems.length) % photoItems.length;
  renderLightboxPhoto();
}

function closeLightboxBtn() {
  if (lightbox) lightbox.classList.remove('active');
}

function closeLightbox(event) {
  if (event.target === lightbox && lightbox) {
    lightbox.classList.remove('active');
  }
}

document.addEventListener('keydown', (event) => {
  if (!lightbox || !lightbox.classList.contains('active')) return;
  if (event.key === 'Escape') closeLightboxBtn();
  if (event.key === 'ArrowRight') navigatePhoto(-1);
  if (event.key === 'ArrowLeft') navigatePhoto(1);
});

// تحميل المعرض أول ما الصفحة تفتح
renderGallery('all');