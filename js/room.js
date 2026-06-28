/* ================================================================
   QR CONNECT — Room JavaScript
   Features: PeerJS real-time chat, text/image/voice/location/emoji,
             Truth or Dare game, theme & customisation settings
   ================================================================ */
'use strict';

// ══════════════════════════════════════════════════════════════════
//  EMOJI DATA
// ══════════════════════════════════════════════════════════════════
const EMOJI_DATA = {
  smileys: ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','😙','😚','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥴','😵','🤯','🤠','🥳','😎','🤓','🧐','😕','😟','🙁','😮','😱','😳','🥺','😢','😭','😤','😠','😡','🤬','😈','👿','💀','☠️','💩','🤡','👻','👾','🎃'],
  people: ['👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦿','🦵','🦶','👁️','👀','🧠','🦷','👶','🧒','👦','👧','🧑','👱','👨','🧔','👩','🧓','👴','👵','🙍','🙎','🙅','🙆','💁','🙋','🧏','🙇','🤦','🤷'],
  animals: ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🙈','🙉','🙊','🐔','🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🦋','🐛','🦗','🦂','🐢','🐊','🦎','🐍','🦕','🦖','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦓','🦍','🦧','🐘','🦛','🦏','🐪','🐫','🦒','🦘'],
  food: ['🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🫒','🥑','🍆','🥔','🥕','🌽','🌶️','🥦','🧄','🧅','🥜','🌰','🍞','🥐','🥖','🫓','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🌭','🍔','🍟','🍕','🫔','🥙','🧆','🌮','🌯','🥗','🥘','🫕','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥮','🍢','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🍦','🍧','🍨','☕','🍵','🧋','🥤','🧃','🍺','🍻','🥂','🍷','🥃','🍸','🍹'],
  activities: ['⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🏓','🏸','🏒','🥍','🏑','🥅','⛳','🏹','🎣','🤿','🥊','🥋','🎽','🛹','🛷','⛸️','🥌','🎿','⛷️','🏂','🏋️','🤼','🤸','🤺','🏇','⛹️','🤾','🏌️','🏄','🚣','🧘','🏊','🚴','🚵','🎯','🎳','🎮','🕹️','🎲','🧩','♟️','🎭','🎨','🎬','🎤','🎧','🎼','🎵','🎶','🎷','🎸','🎹','🎺','🎻','🥁'],
  travel: ['🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🏍️','🛵','🚲','🛴','🛺','🚁','✈️','🚀','🛸','🛶','⛵','🚤','🛥️','🛳️','⛴️','🚢','🚂','🚆','🚇','🚈','🚉','🚊','🚝','🚞','🚋','🚃','🌍','🌎','🌏','🗺️','🗾','🧭','🌋','⛰️','🏔️','🗻','🏕️','🏖️','🏗️','🏘️','🏙️','🏚️','🏛️','🏟️','🏠','🏡','🏢','🏣','🏤','🏥','🏦','🏨','🏩','🏪','🏫','⛪','🕌','🕍'],
  objects: ['💡','🔦','🕯️','🪔','💻','⌨️','🖥️','🖨️','🖱️','🖲️','💾','💿','📀','📱','☎️','📞','📟','📠','📺','📻','🧭','⏱️','⌚','📡','🔋','🔌','💡','🔦','🕯️','🪄','🔮','🪩','🧿','🎁','🎀','🎊','🎉','🪅','🎏','🎐','🪁','🗑️','🪣','🧺','🛒','🎒','🧳','🌂','☂️','☔','⛱️','✏️','📝','✒️','🖊️','📌','📍','📎','🖇️','📏','📐','✂️','🗃️','📦','📫','📪','📬','📭','📮','🗳️','📋','📁','📂','🗂️'],
  symbols: ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','❤️‍🔥','❤️‍🩹','💟','☮️','✝️','☪️','🕉️','☸️','✡️','🔯','☯️','♾️','⚛️','🆔','💯','🔞','🔅','🔆','💲','💱','🔱','📛','🔰','♻️','🔚','🔛','🔜','🔝','🔙','☑️','✅','❌','❎','🛑','⛔','🚫','🚷','🚯','🚱','🚳','📵','🔕','🔇','🔈','🔉','🔊','📢','📣','🔔','🔕','🔠','🔡','🔢','⭐','🌟','💫','✨','🌈','☀️','🌤️','⛅','🌦️','🌧️','⛈️','🌩️','❄️','🌪️','🌫️','🌈']
};

// ══════════════════════════════════════════════════════════════════
//  TRUTH OR DARE DATA
// ══════════════════════════════════════════════════════════════════
const TRUTHS = [
  "What is your biggest fear?",
  "What's the most embarrassing thing that's ever happened to you?",
  "Have you ever lied to get out of trouble? What was it?",
  "What's the most childish thing you still do?",
  "Who was your first crush and what happened?",
  "What's a secret you've never told anyone here?",
  "What's the weirdest dream you've ever had?",
  "What's the most embarrassing song you secretly love?",
  "Have you ever cheated on a test or game?",
  "What's something you're really bad at but pretend to be good at?",
  "What's the pettiest thing you've ever done?",
  "Who do you have a crush on right now?",
  "What's the most ridiculous thing you've ever cried at?",
  "What's your most embarrassing internet search?",
  "What's the worst gift you've ever received?",
  "Have you ever blamed someone else for something you did?",
  "What's the strangest habit you have?",
  "What's the worst date you've ever been on?",
  "What's one thing you'd change about yourself?",
  "What's the most money you've spent on something silly?",
  "Have you ever walked into a glass door or window?",
  "What's something you've done that you thought was cool but now find embarrassing?",
  "What's the most food you've eaten in one sitting?",
  "Do you have any phobias? What are they?",
  "What would your parents be most surprised to find out about you?",
  "Have you ever talked in your sleep? What did you say?",
  "What's a lie you've told that snowballed out of control?",
  "What TV show or movie do you feel guilty watching?",
  "What's the most trouble you've ever gotten into?",
  "Who do you admire most and why?",
  "What's one bad habit you can't quit?",
  "What's something weird that you find attractive?",
  "Have you ever pretended to be sick to get out of something?",
  "What's your most used emoji and why?",
  "What's a skill you wish you had?",
  "What's the worst thing you've ever eaten to be polite?",
  "Have you ever accidentally sent a message to the wrong person?",
  "What's the most random thing on your phone right now?",
  "What's something you bought and immediately regretted?",
  "If you had to eat one food for the rest of your life, what would it be?"
];

const DARES = [
  "Do your best impression of another player in the room.",
  "Speak in an accent for the next 3 messages.",
  "Type out the alphabet backwards without looking it up.",
  "Share your most recent photo from your gallery (nothing private!).",
  "Write a haiku about another player in the room.",
  "Write a love poem to your favourite snack right now.",
  "Text your best friend a random word and screenshot their reply.",
  "Change your display name to something ridiculous for the next 5 minutes.",
  "Tell a joke — if no one laughs, do another dare.",
  "Send a voice message of you singing for 10 seconds.",
  "Say something nice about every person in the room.",
  "Type a message using only emojis that describes your mood.",
  "Do a tongue twister in a voice message: 'She sells sea shells by the seashore' x3.",
  "Write a rap verse about being in this chat room.",
  "Pretend to be a robot for your next 2 messages.",
  "Share your most used app on your phone.",
  "Write the number 1 to 20 as fast as you can.",
  "Tell everyone your most embarrassing autocorrect fail.",
  "Write 5 things you love about yourself.",
  "Send a voice message of your best animal impression.",
  "Draw a self-portrait using emoji only.",
  "Describe your current surroundings as if you're writing a novel.",
  "Reveal the last 3 things you searched on Google.",
  "Type a message with your eyes closed.",
  "Make up a fake holiday and describe how it's celebrated.",
  "Write a movie plot using only 10 words.",
  "Tell everyone your most unpopular opinion.",
  "Use only questions for your next 3 messages.",
  "Send a thumbs-up emoji to someone random in your contacts and screenshot their confusion.",
  "Invent a new word and use it in a sentence.",
  "Describe your day using only food metaphors.",
  "Do 10 virtual jumping jacks by typing 'jump!' 10 times in a row.",
  "Try to make someone laugh using only a gif description (no actual gif).",
  "Write a 3-line horror story.",
  "Give everyone in the room a superhero name and their power.",
  "Tell an incredibly short and bad joke.",
  "Announce something dramatic in a voice message as if you're in a soap opera.",
  "List your 5 most used emojis and explain what they say about you.",
  "Write a motivational speech in exactly 50 words.",
  "Challenge yourself to end every message with 'plot twist!' for the next round."
];

// ══════════════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════════════
const params = new URLSearchParams(window.location.search);
const ROOM_ID = (params.get('room') || '').toUpperCase();
const IS_HOST = params.get('host') === '1';

let myId = null;           // PeerJS peer ID
let myName = '';           // display name
let myEmoji = '🦊';       // avatar emoji
let peer = null;           // PeerJS Peer
let hostConn = null;       // connection to host (if joiner)
let connections = new Map(); // peerId → DataConnection (host only)
let members = new Map();   // peerId → { name, emoji }
let messages = [];         // stored messages (for new joiners — host only)
let soundEnabled = true;
let isRecording = false;
let mediaRecorder = null;
let audioChunks = [];
let recordTimerInterval = null;
let recordSeconds = 0;
let recordedBase64 = null;
let gamePanelOpen = false;
let qrRenderedRoom = false;

// Game state
let gameState = {
  active: false,
  players: [],         // [{ id, name, emoji }]
  currentIndex: 0,
  currentChoice: null, // 'truth' | 'dare'
  roundNumber: 1
};

// ══════════════════════════════════════════════════════════════════
//  THEME
// ══════════════════════════════════════════════════════════════════
let currentTheme = localStorage.getItem('qrc-theme') || 'dark';

function applyTheme(t) {
  currentTheme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('qrc-theme', t);
  const isDark = t === 'dark';
  document.getElementById('theme-icon-room').textContent = isDark ? '🌙' : '☀️';
  const themeSwitch = document.getElementById('theme-toggle-room');
  themeSwitch.classList.toggle('active', isDark);
  themeSwitch.setAttribute('aria-checked', String(isDark));
}
applyTheme(currentTheme);

document.getElementById('theme-btn-room').addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));
document.getElementById('theme-toggle-room').addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));

// Font size
const fontSlider = document.getElementById('font-size-slider');
fontSlider.addEventListener('input', () => {
  const size = fontSlider.value + 'px';
  document.documentElement.style.setProperty('--font-size', size);
  document.getElementById('font-size-label').textContent = size;
  localStorage.setItem('qrc-font', fontSlider.value);
});
const savedFont = localStorage.getItem('qrc-font');
if (savedFont) { fontSlider.value = savedFont; fontSlider.dispatchEvent(new Event('input')); }

// Bubble colour
document.getElementById('color-swatches').addEventListener('click', e => {
  const swatch = e.target.closest('.color-swatch');
  if (!swatch) return;
  document.querySelectorAll('.color-swatch').forEach(s => { s.classList.remove('active'); s.setAttribute('aria-checked','false'); });
  swatch.classList.add('active'); swatch.setAttribute('aria-checked','true');
  const c1 = swatch.dataset.c1, c2 = swatch.dataset.c2;
  document.documentElement.style.setProperty('--bubble-color', c1);
  document.documentElement.style.setProperty('--bubble-color-2', c2);
  document.documentElement.style.setProperty('--accent', c1);
  localStorage.setItem('qrc-color', JSON.stringify({c1,c2}));
});
const savedColor = localStorage.getItem('qrc-color');
if (savedColor) {
  try {
    const {c1,c2} = JSON.parse(savedColor);
    document.documentElement.style.setProperty('--bubble-color', c1);
    document.documentElement.style.setProperty('--bubble-color-2', c2);
    document.documentElement.style.setProperty('--accent', c1);
    document.querySelectorAll('.color-swatch').forEach(s => {
      const isMatch = s.dataset.c1 === c1 && s.dataset.c2 === c2;
      s.classList.toggle('active', isMatch); s.setAttribute('aria-checked', String(isMatch));
    });
  } catch(_){}
}

// Sound
const soundToggle = document.getElementById('sound-toggle');
soundEnabled = localStorage.getItem('qrc-sound') !== 'false';
soundToggle.classList.toggle('active', soundEnabled);
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.classList.toggle('active', soundEnabled);
  soundToggle.setAttribute('aria-checked', String(soundEnabled));
  localStorage.setItem('qrc-sound', soundEnabled);
});

// ══════════════════════════════════════════════════════════════════
//  UTILS
// ══════════════════════════════════════════════════════════════════
function uid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function showToast(msg, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icons = { success:'✅', error:'❌', info:'💜' };
  el.innerHTML = `<span>${icons[type]||'💜'}</span> <span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0'; el.style.transform = 'translateX(100%)';
    el.style.transition = 'all 0.3s ease';
    setTimeout(() => el.remove(), 300);
  }, duration);
}

function playSound(type) {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if (type === 'send') { osc.frequency.value = 880; gain.gain.setValueAtTime(0.1, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1); osc.start(); osc.stop(ctx.currentTime + 0.1); }
    else if (type === 'receive') { osc.frequency.value = 660; gain.gain.setValueAtTime(0.08, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15); osc.start(); osc.stop(ctx.currentTime + 0.15); }
    else if (type === 'join') { osc.frequency.value = 523; gain.gain.setValueAtTime(0.06, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3); osc.start(); osc.stop(ctx.currentTime + 0.3); }
  } catch(_) {}
}

function setBanner(state, text) {
  const banner = document.getElementById('conn-banner');
  const textEl = document.getElementById('conn-text');
  banner.className = `conn-banner ${state}`;
  textEl.textContent = text;
  if (state === 'connected') setTimeout(() => banner.classList.add('hidden'), 3000);
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function compressImage(dataUrl, maxW = 900) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let { width: w, height: h } = img;
      if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.75));
    };
    img.src = dataUrl;
  });
}

function blobToBase64(blob) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

function getAvatarColor(str) {
  const hues = [280,320,200,160,40,10,350,260,180,100];
  let hash = 0;
  for (const c of str) hash = (hash * 31 + c.charCodeAt(0)) | 0;
  return `hsl(${hues[Math.abs(hash) % hues.length]},70%,60%)`;
}

// ══════════════════════════════════════════════════════════════════
//  NAME OVERLAY
// ══════════════════════════════════════════════════════════════════
document.getElementById('name-room-id').textContent = ROOM_ID || '????';

const avatarOptions = document.querySelectorAll('.avatar-option');
avatarOptions.forEach(opt => {
  opt.addEventListener('click', () => {
    avatarOptions.forEach(o => { o.classList.remove('selected'); o.setAttribute('aria-checked','false'); });
    opt.classList.add('selected'); opt.setAttribute('aria-checked','true');
    myEmoji = opt.dataset.emoji;
  });
  opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opt.click(); } });
});

const nameInput = document.getElementById('name-input');
const confirmBtn = document.getElementById('enter-room-confirm');

nameInput.addEventListener('input', () => {
  confirmBtn.disabled = nameInput.value.trim().length < 2;
});

confirmBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (name.length < 2) return;
  myName = name;
  document.getElementById('name-overlay').classList.add('hidden');
  const shell = document.getElementById('app-shell');
  shell.style.display = 'flex';
  initRoom();
});

nameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !confirmBtn.disabled) confirmBtn.click();
});

// ══════════════════════════════════════════════════════════════════
//  SIDEBAR TOGGLE
// ══════════════════════════════════════════════════════════════════
const sidebar = document.getElementById('sidebar');
let sidebarOpen = true;

function setSidebar(open) {
  sidebarOpen = open;
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle('open', open);
  } else {
    sidebar.classList.toggle('collapsed', !open);
  }
}

document.getElementById('sidebar-toggle-btn').addEventListener('click', () => setSidebar(!sidebarOpen));
document.getElementById('collapse-sidebar-btn').addEventListener('click', () => setSidebar(false));

// Close sidebar on mobile when clicking outside
document.addEventListener('click', e => {
  if (window.innerWidth <= 768 && sidebarOpen &&
      !sidebar.contains(e.target) && !document.getElementById('sidebar-toggle-btn').contains(e.target)) {
    setSidebar(false);
  }
});

// Sidebar tabs
document.querySelectorAll('.sidebar-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    tab.classList.add('active'); tab.setAttribute('aria-selected','true');
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
  });
});

// ══════════════════════════════════════════════════════════════════
//  MEMBER LIST UI
// ══════════════════════════════════════════════════════════════════
function renderMembers() {
  const list = document.getElementById('members-list');
  const count = members.size;
  document.getElementById('header-subtitle').textContent =
    count === 0 ? 'No members' : count === 1 ? '1 member online' : `${count} members online`;

  list.innerHTML = '';
  members.forEach(({ name, emoji }, id) => {
    const isMe = id === myId;
    const div = document.createElement('div');
    div.className = 'member-item';
    div.innerHTML = `
      <div class="avatar sm" style="background:${getAvatarColor(name)};font-size:14px;">${emoji}</div>
      <span class="member-name truncate">${name}${isMe ? ' <span class="member-you">(you)</span>' : ''}</span>
      ${IS_HOST && id === myId ? '<span class="member-tag">Host</span>' : ''}
    `;
    list.appendChild(div);
  });
}

// ══════════════════════════════════════════════════════════════════
//  MESSAGES UI
// ══════════════════════════════════════════════════════════════════
const messagesArea = document.getElementById('messages-area');
let lastSenderId = null;

function renderMessage(msg, skipScroll = false) {
  const isOwn = msg.senderId === myId;
  const isNewSender = msg.senderId !== lastSenderId;
  lastSenderId = msg.senderId;

  if (msg.type === 'system') {
    const div = document.createElement('div');
    div.className = 'msg-system';
    div.innerHTML = `<span>${msg.content}</span>`;
    messagesArea.appendChild(div);
  } else {
    // Check if we should append to existing group or start new one
    let wrapper;
    const lastWrapper = messagesArea.querySelector('.msg-wrapper:last-child');
    const canAppend = lastWrapper &&
      lastWrapper.classList.contains(isOwn ? 'own' : '') &&
      !lastWrapper.classList.contains(isOwn ? '' : 'own') &&
      isNewSender === false;

    if (canAppend) {
      wrapper = lastWrapper;
    } else {
      wrapper = document.createElement('div');
      wrapper.className = `msg-wrapper${isOwn ? ' own' : ''}`;

      if (!isOwn) {
        const member = members.get(msg.senderId) || { name: msg.senderName || 'Unknown', emoji: '❓' };
        wrapper.innerHTML = `
          <div class="msg-avatar-col">
            <div class="avatar sm" style="background:${getAvatarColor(member.name)};font-size:12px;">${member.emoji}</div>
          </div>
          <div class="msg-bubble-group">
            <div class="msg-sender-name">${member.name}</div>
          </div>
        `;
      } else {
        wrapper.innerHTML = `<div class="msg-bubble-group"></div>`;
      }
      messagesArea.appendChild(wrapper);
    }

    const group = wrapper.querySelector('.msg-bubble-group');

    // Remove old time stamp if there is one
    const oldTime = group.querySelector('.msg-time');
    if (oldTime) oldTime.remove();

    let bubbleHtml = '';
    if (msg.type === 'text') {
      bubbleHtml = `<div class="msg-bubble">${escapeHtml(msg.content)}</div>`;
    } else if (msg.type === 'image') {
      bubbleHtml = `<div class="msg-bubble" style="padding:4px;">
        <img class="msg-image" src="${msg.data}" alt="Shared image" loading="lazy" />
      </div>`;
    } else if (msg.type === 'voice') {
      const waveHtml = Array.from({length:20}).map((_, i) => {
        const h = 6 + Math.random() * 18;
        return `<div class="wave-bar" style="height:${h}px;"></div>`;
      }).join('');
      bubbleHtml = `<div class="msg-bubble voice-message">
        <button class="voice-play-btn" data-src="${msg.data}" aria-label="Play voice message">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </button>
        <div class="voice-waveform">${waveHtml}</div>
        <span class="voice-duration" aria-label="Duration">${msg.duration || '0:00'}</span>
      </div>`;
    } else if (msg.type === 'location') {
      const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${msg.lng-0.005},${msg.lat-0.005},${msg.lng+0.005},${msg.lat+0.005}&layer=mapnik&marker=${msg.lat},${msg.lng}`;
      const extUrl = `https://www.openstreetmap.org/?mlat=${msg.lat}&mlon=${msg.lng}&zoom=15`;
      bubbleHtml = `<div class="msg-bubble" style="padding:8px;min-width:220px;">
        <div class="location-msg">
          <div class="location-map-thumb">
            <iframe src="${mapUrl}" loading="lazy" title="Shared location map"></iframe>
            <a href="${extUrl}" target="_blank" rel="noopener noreferrer" aria-label="Open location in OpenStreetMap"></a>
          </div>
          <div class="location-label">📍 <span>Shared location</span></div>
        </div>
      </div>`;
    } else if (msg.type === 'emoji') {
      bubbleHtml = `<div class="msg-bubble" style="font-size:36px;padding:8px 14px;background:transparent;border-color:transparent;">${msg.content}</div>`;
    }

    const div = document.createElement('div');
    div.innerHTML = bubbleHtml;
    const bubble = div.firstElementChild;
    group.appendChild(bubble);

    // Time stamp
    const timeEl = document.createElement('div');
    timeEl.className = 'msg-time';
    timeEl.textContent = formatTime(msg.timestamp);
    timeEl.setAttribute('aria-label', `Sent at ${formatTime(msg.timestamp)}`);
    group.appendChild(timeEl);

    // Image click → lightbox
    const img = group.querySelector('.msg-image');
    if (img) {
      img.addEventListener('click', () => openLightbox(msg.data));
    }

    // Voice play
    const playBtn = group.querySelector('.voice-play-btn');
    if (playBtn) {
      let audio = null;
      let playing = false;
      playBtn.addEventListener('click', () => {
        if (!audio) {
          audio = new Audio(playBtn.dataset.src);
          audio.onended = () => {
            playing = false;
            playBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
          };
        }
        if (playing) {
          audio.pause(); playing = false;
          playBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
        } else {
          audio.play(); playing = true;
          playBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
        }
      });
    }
  }

  if (!skipScroll) {
    messagesArea.scrollTop = messagesArea.scrollHeight;
  }
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML.replace(/\n/g, '<br>');
}

function addSystemMsg(text) {
  renderMessage({ type: 'system', content: text });
}

// Lightbox
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  lb.classList.remove('hidden');
  lb.focus();
}
document.getElementById('lightbox').addEventListener('click', () => {
  document.getElementById('lightbox').classList.add('hidden');
  document.getElementById('lightbox-img').src = '';
});

// ══════════════════════════════════════════════════════════════════
//  PEERJS NETWORKING
// ══════════════════════════════════════════════════════════════════
function initRoom() {
  if (!ROOM_ID) { showToast('No room ID found in URL!', 'error'); return; }

  document.getElementById('sidebar-room-id').textContent = ROOM_ID;
  document.getElementById('header-room-id').textContent = ROOM_ID;
  document.title = `CircleHub — Circle ${ROOM_ID}`;

  // Add self to members
  const selfId = IS_HOST ? `qrc_${ROOM_ID}` : `qrc_${ROOM_ID}_${uid()}`;
  myId = selfId;
  members.set(myId, { name: myName, emoji: myEmoji });

  setBanner('connecting', 'Connecting to room…');

  try {
    peer = new Peer(selfId, {
      config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] }
    });
  } catch(e) {
    setBanner('error', 'PeerJS not loaded. Please check your connection.');
    fallbackLocalMode();
    return;
  }

  peer.on('open', id => {
    console.log('[PeerJS] My ID:', id);
    if (IS_HOST) {
      hostMode();
    } else {
      joinMode();
    }
  });

  peer.on('error', err => {
    console.error('[PeerJS] Error:', err);
    if (err.type === 'peer-unavailable') {
      setBanner('error', 'Room not found or host disconnected');
      showToast('Could not connect — host may have left', 'error');
      fallbackLocalMode();
    } else if (err.type === 'unavailable-id') {
      // ID taken → we are a joiner not a host
      myId = `qrc_${ROOM_ID}_${uid()}`;
      peer.destroy();
      peer = new Peer(myId);
      peer.on('open', () => joinMode());
    } else {
      setBanner('error', 'Connection error — working in local mode');
      fallbackLocalMode();
    }
  });
}

// ── HOST MODE ─────────────────────────────────────────────────────
function hostMode() {
  setBanner('connected', `Room ready! You are the host`);
  renderMembers();
  addSystemMsg('Circle created! Share the QR code to invite friends! 🎉');
  playSound('join');

  peer.on('connection', conn => {
    conn.on('open', () => {
      connections.set(conn.peer, conn);
      console.log('[Host] New connection from', conn.peer);
    });

    conn.on('data', data => handleHostReceive(data, conn));

    conn.on('close', () => {
      connections.delete(conn.peer);
      const m = members.get(conn.peer);
      if (m) {
        members.delete(conn.peer);
        renderMembers();
        addSystemMsg(`${m.emoji} ${m.name} left the room`);
        broadcastAll({ type: 'member_left', peerId: conn.peer }, conn.peer);
        // Update game state if needed
        if (gameState.active) removePlayerFromGame(conn.peer);
      }
    });
  });
}

function handleHostReceive(data, fromConn) {
  if (data.type === 'join') {
    // New member joined
    const { name, emoji, peerId } = data;
    members.set(peerId, { name, emoji });
    renderMembers();
    playSound('join');
    addSystemMsg(`${emoji} ${name} joined the room!`);

    // Send them: current members + recent messages + game state
    fromConn.send({
      type: 'init',
      members: Array.from(members.entries()).map(([id, m]) => ({ id, ...m })),
      messages: messages.slice(-80),
      gameState
    });

    // Notify all others
    broadcastAll({
      type: 'member_joined',
      peerId, name, emoji
    }, peerId);

  } else if (['message','image','voice','location','emoji'].includes(data.type)) {
    // Store and broadcast message
    messages.push(data);
    if (messages.length > 100) messages.shift();
    renderMessage(data);
    playSound('receive');
    broadcastAll(data, fromConn.peer);

  } else if (data.type === 'game_update') {
    // Relay game state to all
    gameState = data.gameState;
    renderGame();
    broadcastAll(data, fromConn.peer);

  } else if (data.type === 'typing') {
    broadcastAll(data, fromConn.peer);
    showTypingIndicator(data.name, data.isTyping);
  }
}

function broadcastAll(data, exceptId = null) {
  connections.forEach((conn, id) => {
    if (id !== exceptId) {
      try { conn.send(data); } catch(_) {}
    }
  });
}

// ── JOINER MODE ───────────────────────────────────────────────────
function joinMode() {
  const hostId = `qrc_${ROOM_ID}`;
  setBanner('connecting', 'Joining room…');

  hostConn = peer.connect(hostId, { reliable: true, serialization: 'json' });

  hostConn.on('open', () => {
    setBanner('connecting', 'Authenticating…');
    hostConn.send({ type: 'join', name: myName, emoji: myEmoji, peerId: myId });
  });

  hostConn.on('data', data => handleJoinerReceive(data));

  hostConn.on('close', () => {
    setBanner('error', 'Host disconnected');
    showToast('Host has left the room', 'error');
  });

  hostConn.on('error', err => {
    console.error('[Joiner] Connection error:', err);
    setBanner('error', 'Could not reach host');
    fallbackLocalMode();
  });
}

function handleJoinerReceive(data) {
  if (data.type === 'init') {
    // Got initial state
    data.members.forEach(m => members.set(m.id, { name: m.name, emoji: m.emoji }));
    members.set(myId, { name: myName, emoji: myEmoji });
    renderMembers();
    setBanner('connected', `Connected to room ${ROOM_ID}`);
    playSound('join');
    addSystemMsg(`You joined as ${myEmoji} ${myName}!`);

    // Render existing messages
    data.messages.forEach(m => renderMessage(m, true));
    messagesArea.scrollTop = messagesArea.scrollHeight;

    // Restore game state
    if (data.gameState && data.gameState.active) {
      gameState = data.gameState;
      renderGame();
    }

  } else if (data.type === 'member_joined') {
    members.set(data.peerId, { name: data.name, emoji: data.emoji });
    renderMembers();
    addSystemMsg(`${data.emoji} ${data.name} joined!`);
    playSound('join');

  } else if (data.type === 'member_left') {
    const m = members.get(data.peerId);
    if (m) {
      members.delete(data.peerId);
      renderMembers();
      addSystemMsg(`${m.emoji} ${m.name} left the room`);
    }

  } else if (['message','image','voice','location','emoji'].includes(data.type)) {
    renderMessage(data);
    playSound('receive');

  } else if (data.type === 'game_update') {
    gameState = data.gameState;
    renderGame();

  } else if (data.type === 'typing') {
    showTypingIndicator(data.name, data.isTyping);
  }
}

// ── FALLBACK LOCAL MODE ───────────────────────────────────────────
function fallbackLocalMode() {
  console.log('[Local] Running in local/broadcast mode');
  setBanner('connecting', 'Demo mode — messages stay on this device');
  members.set(myId, { name: myName, emoji: myEmoji });
  renderMembers();
  addSystemMsg(`Welcome to CircleHub, ${myEmoji} ${myName}! (Local demo mode — open in two tabs to test multi-user chat)`);

  // Use BroadcastChannel if available (same-origin multi-tab)
  if (window.BroadcastChannel) {
    const bc = new BroadcastChannel(`qrc_${ROOM_ID}`);
    bc.onmessage = e => {
      const data = e.data;
      if (data.type === 'join_bc') {
        members.set(data.peerId, { name: data.name, emoji: data.emoji });
        renderMembers();
        addSystemMsg(`${data.emoji} ${data.name} joined!`);
        bc.postMessage({ type: 'members_sync', members: Array.from(members.entries()) });
      } else if (data.type === 'members_sync') {
        data.members.forEach(([id, m]) => { if (!members.has(id)) members.set(id, m); });
        renderMembers();
      } else if (['message','image','voice','location','emoji'].includes(data.type)) {
        if (data.senderId !== myId) { renderMessage(data); playSound('receive'); }
      } else if (data.type === 'game_update') {
        gameState = data.gameState; renderGame();
      }
    };
    bc.postMessage({ type: 'join_bc', peerId: myId, name: myName, emoji: myEmoji });
    window._bc = bc;

    // Wrap send functions
    window._bcSend = (data) => bc.postMessage(data);
    setBanner('connected', `Demo mode — Room ${ROOM_ID}`);
  }
}

// ── Send message helper ───────────────────────────────────────────
function sendData(data) {
  data.senderId = data.senderId || myId;
  data.senderName = data.senderName || myName;
  data.timestamp = data.timestamp || Date.now();

  if (IS_HOST) {
    // Host: store and broadcast
    if (!['typing','game_update'].includes(data.type)) {
      messages.push(data);
      if (messages.length > 100) messages.shift();
    }
    broadcastAll(data);
  } else if (hostConn && hostConn.open) {
    hostConn.send(data);
  } else if (window._bcSend) {
    window._bcSend(data);
  }

  // Render locally (except typing indicators)
  if (!['typing','game_update'].includes(data.type)) {
    renderMessage(data);
    playSound('send');
  }
}

// ══════════════════════════════════════════════════════════════════
//  TEXT INPUT & SENDING
// ══════════════════════════════════════════════════════════════════
const textInput = document.getElementById('text-input');
const sendBtn = document.getElementById('send-btn');
let typingTimeout = null;

textInput.addEventListener('input', () => {
  autoResizeTextarea(textInput);
  sendTyping(true);
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => sendTyping(false), 2000);
});

textInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTextMessage(); }
});

sendBtn.addEventListener('click', sendTextMessage);

function sendTextMessage() {
  const text = textInput.value.trim();
  if (!text) return;
  sendData({ type: 'text', content: text });
  textInput.value = '';
  autoResizeTextarea(textInput);
  sendTyping(false);
  closeEmojiPicker();
}

function sendTyping(isTyping) {
  const data = { type: 'typing', name: myName, peerId: myId, isTyping, senderId: myId };
  if (IS_HOST) broadcastAll(data);
  else if (hostConn && hostConn.open) hostConn.send(data);
  else if (window._bcSend) window._bcSend(data);
}

// Typing indicator
let typingUsers = new Map();
function showTypingIndicator(name, isTyping) {
  if (isTyping) typingUsers.set(name, Date.now());
  else typingUsers.delete(name);

  const indicator = document.getElementById('typing-indicator');
  if (typingUsers.size === 0) { indicator.innerHTML = ''; return; }
  const names = Array.from(typingUsers.keys()).slice(0,3).join(', ');
  indicator.innerHTML = `
    <div class="typing-dots" aria-hidden="true"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>
    <span>${names} ${typingUsers.size === 1 ? 'is' : 'are'} typing…</span>
  `;
}

// ══════════════════════════════════════════════════════════════════
//  EMOJI PICKER
// ══════════════════════════════════════════════════════════════════
const emojiPicker = document.getElementById('emoji-picker');
const emojiGrid = document.getElementById('emoji-grid');
const emojiSearch = document.getElementById('emoji-search-input');
let currentEmojiCat = 'smileys';

function renderEmojiGrid(emojis) {
  emojiGrid.innerHTML = '';
  emojis.forEach(e => {
    const btn = document.createElement('button');
    btn.className = 'emoji-btn';
    btn.textContent = e;
    btn.setAttribute('aria-label', e);
    btn.setAttribute('role', 'option');
    btn.addEventListener('click', () => insertEmoji(e));
    emojiGrid.appendChild(btn);
  });
}

function insertEmoji(emoji) {
  // Check if it's a standalone emoji (just the emoji, no other text)
  const val = textInput.value.trim();
  if (val === '') {
    // Send as standalone emoji message
    sendData({ type: 'emoji', content: emoji });
    closeEmojiPicker();
    return;
  }
  // Insert into text input
  const start = textInput.selectionStart;
  const end = textInput.selectionEnd;
  textInput.value = textInput.value.slice(0, start) + emoji + textInput.value.slice(end);
  textInput.selectionStart = textInput.selectionEnd = start + emoji.length;
  textInput.focus();
}

function closeEmojiPicker() {
  emojiPicker.classList.add('hidden');
  document.getElementById('emoji-toggle-btn').setAttribute('aria-expanded', 'false');
}

document.getElementById('emoji-toggle-btn').addEventListener('click', e => {
  e.stopPropagation();
  const open = emojiPicker.classList.contains('hidden');
  if (open) {
    emojiPicker.classList.remove('hidden');
    document.getElementById('emoji-toggle-btn').setAttribute('aria-expanded', 'true');
    renderEmojiGrid(EMOJI_DATA[currentEmojiCat]);
    emojiSearch.value = '';
    emojiSearch.focus();
  } else {
    closeEmojiPicker();
  }
});

document.querySelectorAll('.emoji-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.emoji-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentEmojiCat = btn.dataset.cat;
    emojiSearch.value = '';
    renderEmojiGrid(EMOJI_DATA[currentEmojiCat]);
  });
});

emojiSearch.addEventListener('input', () => {
  const q = emojiSearch.value.trim().toLowerCase();
  if (!q) { renderEmojiGrid(EMOJI_DATA[currentEmojiCat]); return; }
  const all = Object.values(EMOJI_DATA).flat();
  // Simple filter by unicode name approximation — just show all and let user pick
  renderEmojiGrid(all.slice(0, 64));
});

document.addEventListener('click', e => {
  if (!emojiPicker.contains(e.target) && e.target !== document.getElementById('emoji-toggle-btn')) {
    closeEmojiPicker();
  }
});

// ══════════════════════════════════════════════════════════════════
//  IMAGE SHARING
// ══════════════════════════════════════════════════════════════════
document.getElementById('image-btn').addEventListener('click', () => {
  document.getElementById('image-file-input').click();
});

document.getElementById('image-file-input').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) { showToast('Image too large (max 10MB)', 'error'); return; }

  try {
    const reader = new FileReader();
    reader.onload = async ev => {
      const compressed = await compressImage(ev.target.result, 900);
      sendData({ type: 'image', data: compressed });
    };
    reader.readAsDataURL(file);
  } catch(err) {
    showToast('Could not process image', 'error');
  }

  e.target.value = '';
});

// ══════════════════════════════════════════════════════════════════
//  VOICE RECORDING
// ══════════════════════════════════════════════════════════════════
const voiceModal = document.getElementById('voice-modal');
const voiceRecordBtn = document.getElementById('voice-record-btn');
const voiceTimerEl = document.getElementById('voice-timer');
const voiceLabel = document.getElementById('voice-label');
const voiceSendBtn = document.getElementById('voice-send-btn');
const voiceCancelBtn = document.getElementById('voice-cancel-btn');

document.getElementById('voice-btn').addEventListener('click', () => {
  voiceModal.classList.remove('hidden');
  resetVoiceUI();
});

voiceCancelBtn.addEventListener('click', () => {
  stopRecording();
  voiceModal.classList.add('hidden');
  recordedBase64 = null;
  resetVoiceUI();
});

voiceRecordBtn.addEventListener('click', async () => {
  if (!isRecording && !recordedBase64) {
    await startRecording();
  } else if (isRecording) {
    await stopRecordingAndCapture();
  }
});

voiceSendBtn.addEventListener('click', () => {
  if (!recordedBase64) return;
  const duration = formatDuration(recordSeconds);
  sendData({ type: 'voice', data: recordedBase64, duration });
  voiceModal.classList.add('hidden');
  recordedBase64 = null;
  resetVoiceUI();
});

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream, { mimeType: getSupportedMime() });
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) audioChunks.push(e.data); };
    mediaRecorder.start(100);
    isRecording = true;
    recordSeconds = 0;
    voiceRecordBtn.classList.add('recording');
    voiceLabel.textContent = 'Recording… tap to stop';
    recordTimerInterval = setInterval(() => {
      recordSeconds++;
      voiceTimerEl.textContent = formatDuration(recordSeconds);
      if (recordSeconds >= 60) stopRecordingAndCapture(); // max 60s
    }, 1000);
  } catch(err) {
    showToast('Microphone access denied', 'error');
    voiceModal.classList.add('hidden');
  }
}

function getSupportedMime() {
  const types = ['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'];
  return types.find(t => MediaRecorder.isTypeSupported(t)) || '';
}

function stopRecording() {
  if (mediaRecorder && isRecording) {
    mediaRecorder.stop();
    mediaRecorder.stream.getTracks().forEach(t => t.stop());
    isRecording = false;
    clearInterval(recordTimerInterval);
    voiceRecordBtn.classList.remove('recording');
  }
}

async function stopRecordingAndCapture() {
  stopRecording();
  return new Promise(resolve => {
    mediaRecorder.onstop = async () => {
      const blob = new Blob(audioChunks, { type: getSupportedMime() || 'audio/webm' });
      recordedBase64 = await blobToBase64(blob);
      voiceLabel.textContent = `Recording ready (${formatDuration(recordSeconds)}) — tap Send`;
      voiceSendBtn.disabled = false;
      voiceRecordBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" style="fill:currentColor;opacity:0.5;"/>
        </svg>
      `;
      voiceRecordBtn.style.background = 'var(--accent-green)';
      resolve();
    };
  });
}

function resetVoiceUI() {
  isRecording = false;
  recordedBase64 = null;
  recordSeconds = 0;
  clearInterval(recordTimerInterval);
  voiceTimerEl.textContent = '0:00';
  voiceLabel.textContent = 'Tap to start recording';
  voiceSendBtn.disabled = true;
  voiceRecordBtn.classList.remove('recording');
  voiceRecordBtn.style.background = '';
  voiceRecordBtn.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>`;
}

function formatDuration(s) {
  return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
}

// ══════════════════════════════════════════════════════════════════
//  LOCATION SHARING
// ══════════════════════════════════════════════════════════════════
document.getElementById('location-btn').addEventListener('click', () => {
  if (!navigator.geolocation) { showToast('Geolocation not supported', 'error'); return; }
  showToast('Getting your location…', 'info', 2000);
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: lat, longitude: lng } = pos.coords;
    sendData({ type: 'location', lat, lng });
  }, err => {
    console.error(err);
    showToast('Location access denied', 'error');
  }, { timeout: 10000 });
});

// ══════════════════════════════════════════════════════════════════
//  QR CODE IN ROOM
// ══════════════════════════════════════════════════════════════════
function getRoomUrl() {
  const base = window.location.href.split('room.html')[0].replace(/\/$/, '');
  return `${base}/room.html?room=${ROOM_ID}`;
}

function renderRoomQR() {
  if (qrRenderedRoom) return;
  const container = document.getElementById('room-qr-container');
  container.innerHTML = '';
  try {
    new QRCode(container, {
      text: getRoomUrl(),
      width: 180, height: 180,
      colorDark: '#000000', colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
    qrRenderedRoom = true;
  } catch(e) {
    container.textContent = 'QR unavailable — share the link';
  }
}

['qr-sidebar-btn','room-qr-btn'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    const modal = document.getElementById('room-qr-modal');
    document.getElementById('room-code-modal-display').textContent = ROOM_ID;
    modal.classList.remove('hidden');
    setTimeout(renderRoomQR, 50);
  });
});

document.getElementById('room-qr-close').addEventListener('click', () => {
  document.getElementById('room-qr-modal').classList.add('hidden');
});

document.getElementById('room-qr-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('room-qr-modal')) {
    document.getElementById('room-qr-modal').classList.add('hidden');
  }
});

document.getElementById('room-code-modal-display').addEventListener('click', () => {
  navigator.clipboard.writeText(ROOM_ID).then(() => {
    document.getElementById('modal-copy-feedback').textContent = '✅ Copied!';
    setTimeout(() => document.getElementById('modal-copy-feedback').textContent = '', 2000);
  });
});

document.getElementById('copy-room-link-btn').addEventListener('click', () => {
  navigator.clipboard.writeText(getRoomUrl()).then(() => showToast('Invite link copied!', 'success'));
});

// ══════════════════════════════════════════════════════════════════
//  TRUTH OR DARE GAME
// ══════════════════════════════════════════════════════════════════
const gamePanel = document.getElementById('game-panel');

document.getElementById('game-toggle-btn').addEventListener('click', () => {
  gamePanelOpen = !gamePanelOpen;
  gamePanel.classList.toggle('hidden', !gamePanelOpen);
  if (window.innerWidth <= 768) gamePanel.classList.toggle('open', gamePanelOpen);
  document.getElementById('game-toggle-btn').setAttribute('aria-expanded', String(gamePanelOpen));
});

document.getElementById('game-close-btn').addEventListener('click', () => {
  gamePanelOpen = false;
  gamePanel.classList.add('hidden');
  if (window.innerWidth <= 768) gamePanel.classList.remove('open');
  document.getElementById('game-toggle-btn').setAttribute('aria-expanded', 'false');
});

document.getElementById('start-game-btn').addEventListener('click', () => {
  const players = Array.from(members.entries()).map(([id, m]) => ({ id, name: m.name, emoji: m.emoji }));
  if (players.length < 1) { showToast('Need at least 1 player!', 'error'); return; }
  gameState = {
    active: true,
    players: shuffle([...players]),
    currentIndex: 0,
    currentChoice: null,
    roundNumber: 1
  };
  broadcastGameState();
  renderGame();
});

document.getElementById('pick-truth-btn').addEventListener('click', () => pickChoice('truth'));
document.getElementById('pick-dare-btn').addEventListener('click', () => pickChoice('dare'));

document.getElementById('pass-btn').addEventListener('click', () => nextTurn());
document.getElementById('complete-btn').addEventListener('click', () => nextTurn());

document.getElementById('end-game-btn').addEventListener('click', () => {
  gameState = { active: false, players: [], currentIndex: 0, currentChoice: null, roundNumber: 1 };
  broadcastGameState();
  renderGame();
  addSystemMsg('🎮 Truth or Dare game ended!');
});

function pickChoice(choice) {
  const currentPlayer = gameState.players[gameState.currentIndex];
  if (currentPlayer.id !== myId) return; // not my turn
  const pool = choice === 'truth' ? TRUTHS : DARES;
  const question = pool[Math.floor(Math.random() * pool.length)];
  gameState.currentChoice = choice;
  gameState.currentQuestion = question;
  broadcastGameState();
  renderGame();
  addSystemMsg(`${currentPlayer.emoji} ${currentPlayer.name} chose ${choice === 'truth' ? '💭 Truth' : '🔥 Dare'}`);
}

function nextTurn() {
  gameState.currentChoice = null;
  gameState.currentQuestion = null;
  gameState.currentIndex = (gameState.currentIndex + 1) % gameState.players.length;
  if (gameState.currentIndex === 0) gameState.roundNumber++;
  broadcastGameState();
  renderGame();
}

function removePlayerFromGame(peerId) {
  gameState.players = gameState.players.filter(p => p.id !== peerId);
  if (gameState.players.length === 0) { gameState.active = false; }
  else if (gameState.currentIndex >= gameState.players.length) { gameState.currentIndex = 0; }
  broadcastGameState();
  renderGame();
}

function broadcastGameState() {
  sendData({ type: 'game_update', gameState, senderId: myId, timestamp: Date.now() });
}

function renderGame() {
  const lobby = document.getElementById('game-lobby');
  const active = document.getElementById('game-active');
  const playersListEl = document.getElementById('players-list-game');
  const turnPlayerEl = document.getElementById('turn-player-text');
  const turnEmojiEl = document.getElementById('turn-player-emoji');
  const choiceSection = document.getElementById('choice-section');
  const questionCard = document.getElementById('question-card');
  const waitingLabel = document.getElementById('waiting-label');

  if (!gameState.active) {
    lobby.classList.remove('hidden');
    active.classList.add('hidden');
    return;
  }

  lobby.classList.add('hidden');
  active.classList.remove('hidden');

  // Players list
  playersListEl.innerHTML = '';
  gameState.players.forEach((p, i) => {
    const isCurrent = i === gameState.currentIndex;
    const div = document.createElement('div');
    div.className = `player-item${isCurrent ? ' active' : ''}`;
    div.setAttribute('aria-label', `${p.name}${isCurrent ? ' - current turn' : ''}`);
    div.innerHTML = `
      <span class="player-emoji" aria-hidden="true">${p.emoji}</span>
      <span>${p.name}${p.id === myId ? ' (you)' : ''}</span>
      ${isCurrent ? '<span class="player-indicator">Turn!</span>' : ''}
    `;
    playersListEl.appendChild(div);
  });

  const currentPlayer = gameState.players[gameState.currentIndex];
  if (!currentPlayer) return;
  turnPlayerEl.textContent = currentPlayer.name + (currentPlayer.id === myId ? ' (you)' : '');
  turnEmojiEl.textContent = currentPlayer.emoji;

  const isMyTurn = currentPlayer.id === myId;

  if (!gameState.currentChoice) {
    // Show choice buttons
    choiceSection.classList.remove('hidden');
    questionCard.classList.add('hidden');
    document.getElementById('pick-truth-btn').disabled = !isMyTurn;
    document.getElementById('pick-dare-btn').disabled = !isMyTurn;
    document.getElementById('pick-truth-btn').style.opacity = isMyTurn ? '1' : '0.4';
    document.getElementById('pick-dare-btn').style.opacity = isMyTurn ? '1' : '0.4';
    waitingLabel.style.display = isMyTurn ? 'none' : 'block';
    document.getElementById('waiting-player-name').textContent = currentPlayer.name;
  } else {
    // Show question
    choiceSection.classList.add('hidden');
    questionCard.classList.remove('hidden');
    questionCard.className = `question-card ${gameState.currentChoice}`;
    document.getElementById('question-type-label').textContent = gameState.currentChoice.toUpperCase();
    document.getElementById('question-text').textContent = gameState.currentQuestion;
    document.getElementById('pass-btn').disabled = !isMyTurn;
    document.getElementById('complete-btn').disabled = !isMyTurn;
    document.getElementById('pass-btn').style.opacity = isMyTurn ? '1' : '0.4';
    document.getElementById('complete-btn').style.opacity = isMyTurn ? '1' : '0.4';
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ══════════════════════════════════════════════════════════════════
//  KEYBOARD SHORTCUTS & CLEANUP
// ══════════════════════════════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeEmojiPicker();
    document.getElementById('room-qr-modal').classList.add('hidden');
    document.getElementById('lightbox').classList.add('hidden');
  }
});

window.addEventListener('beforeunload', () => {
  if (peer) peer.destroy();
  if (window._bc) window._bc.close();
});

// ══════════════════════════════════════════════════════════════════
//  INIT CHECK
// ══════════════════════════════════════════════════════════════════
if (!ROOM_ID) {
  document.getElementById('name-overlay').innerHTML = `
    <div class="name-overlay-box">
      <div style="font-size:48px;">🫧</div>
      <h2 style="font-family:'Space Grotesk',sans-serif;margin:16px 0 8px;">No Circle Found</h2>
      <p style="color:var(--text-secondary);margin-bottom:24px;">No circle ID in the URL. Go back and create or join a circle.</p>
      <a href="index.html" class="btn btn-primary">← Back to CircleHub</a>
    </div>
  `;
}
