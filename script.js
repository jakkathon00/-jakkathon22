const sweetWords = [
  "รักน้อยหน่าที่สุดในโลกเลย 💗",
  "ต่อให้เธอไม่ดี เราก็ยังเลือกเธออยู่ดี 💕",
  "ยิ้มของน้อยหน่าทำให้ใจเราละลายทุกที 🍦",
  "อยู่ข้าง ๆ กันแบบนี้ไปนาน ๆ นะ 🧸",
  "คิดถึงเธอทุกวันเลย ไม่เคยหยุดคิดถึงสักวัน 🌙",
  "เธอคือคนที่ทำให้ใจเราเต้นแรงที่สุด 💓",
  "ไม่ต้องดีที่สุดก็ได้ แค่เป็นน้อยหน่าก็พอแล้ว 🌷",
  "ใจเรามีที่ว่างให้เธอเสมอนะ 🏠",
  "ขอบคุณที่เกิดมาให้เรารักนะ 🎀",
  "เธอคือของขวัญที่ดีที่สุดของเรา 🎁",
  "ถ้ามีดาวทุกดวง เราก็จะยกให้น้อยหน่าหมดเลย ⭐",
  "รักเธอมากกว่าเมื่อวาน แต่น้อยกว่าพรุ่งนี้นะ 🌈",
  "น้อยหน่าน่ารักที่สุดในจักรวาลเลย 🐰",
  "กลับมาหาเรานะ เราจะดูแลเธออย่างดีเลย 🥺",
  "รักนะ รักมาก ๆ เลย รักที่สุดเลย 💖"
];

const yes = document.getElementById('yes');
const no = document.getElementById('no');
const ask = document.getElementById('ask');
const answer = document.getElementById('answer');

// คำหวานวิ่งผ่านหน้าจอ (สุ่มความสูง ทิศทาง ขนาด ความเร็ว)
let wordIndex = 0;
function flyWord() {
  const el = document.createElement('div');
  el.className = 'flyword ' + (Math.random() < 0.5 ? 'to-left' : 'to-right');
  el.textContent = sweetWords[wordIndex++ % sweetWords.length];
  el.style.top = (4 + Math.random() * 88) + 'vh';
  el.style.fontSize = (0.95 + Math.random() * 0.9) + 'rem';
  const d = 7 + Math.random() * 7;
  el.style.animationDuration = d + 's';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), d * 1000 + 200);
}

// ปุ่ม "ไม่รัก" วิ่งหนี (กดไม่ได้ น่ารัก ๆ)
function runAway() {
  const maxX = 120, maxY = 60;
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;
  no.style.transform = `translate(${x}px, ${y}px) rotate(${(Math.random() * 30 - 15)}deg)`;
  yes.style.transform = `scale(${Math.min(1.5, 1 + Math.random() * 0.2 + 0.05)})`;
}
no.addEventListener('mouseenter', runAway);
no.addEventListener('touchstart', e => { e.preventDefault(); runAway(); });
no.addEventListener('click', runAway);

// หัวใจระเบิดตอนกดรัก
function burst() {
  const icons = ['💗', '💖', '💕', '🌸', '🎀', '✨', '🐰', '🍓'];
  for (let i = 0; i < 40; i++) {
    const h = document.createElement('div');
    h.className = 'burst';
    h.textContent = icons[Math.floor(Math.random() * icons.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (18 + Math.random() * 30) + 'px';
    const d = 3 + Math.random() * 4;
    h.style.animationDuration = d + 's';
    h.style.animationDelay = Math.random() * 1.2 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), (d + 1.5) * 1000);
  }
}

// ===== เพลงประกอบ (YouTube ซ่อนไว้ ไม่มีปุ่มปิด) =====
const VIDEO_ID = 'Uj93hicGDNc';
let ytPlayer = null;
let wantPlay = false;

function onYouTubeIframeAPIReady() {
  ytPlayer = new YT.Player('player', {
    width: '220',
    height: '220',
    videoId: VIDEO_ID,
    playerVars: {
      controls: 0,        // ไม่มีแถบควบคุม
      disablekb: 1,       // ปิดคีย์ลัด
      fs: 0,
      modestbranding: 1,
      rel: 0,
      playsinline: 1,
      loop: 1,
      playlist: VIDEO_ID, // จำเป็นสำหรับการเล่นวนซ้ำ
      origin: location.origin.startsWith('http') ? location.origin : undefined
    },
    events: {
      onReady: () => { if (wantPlay) startMusic(); },
      onError: e => console.warn('YouTube error code:', e.data),
      onStateChange: e => {
        // ถ้าเพลงจบ ให้เล่นใหม่
        if (e.data === YT.PlayerState.ENDED) ytPlayer.playVideo();
      }
    }
  });
}

function startMusic() {
  wantPlay = true;
  if (ytPlayer && ytPlayer.playVideo) {
    ytPlayer.unMute();
    ytPlayer.setVolume(80);
    ytPlayer.playVideo();
  }
}

yes.addEventListener('click', () => {
  startMusic();   // เริ่มเพลงตอนกดรัก (เบราว์เซอร์ต้องให้ผู้ใช้กดก่อนถึงเล่นเสียงได้)
  ask.classList.add('hidden');
  answer.classList.remove('hidden');
  burst();

  // คำหวานวิ่งเต็มหน้าจอ: ชุดแรกทยอยออกมาก่อน แล้ววิ่งต่อเรื่อย ๆ
  for (let i = 0; i < 14; i++) setTimeout(flyWord, i * 350);
  setInterval(flyWord, 800);

  setInterval(burst, 6000);
});
