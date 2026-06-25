/**
 * STEM Quest - Global State & UI Manager
 * Handles LocalStorage state, custom Confetti engine, and AI Tutor simulation
 */

// Default state structure
const DEFAULT_STATE = {
  xp: 0,
  level: 1,
  streak: 1,
  coins: 50,
  lastActiveDate: new Date().toDateString(),
  badges: [],
  completedLessons: [],
  completedQuizzes: [],
  profile: {
    name: "Aarav Sharma",
    classLevel: "8",
    school: "Gram Panchayat High School",
    avatar: "avatar-boy-1"
  }
};

// Initialize State
function getUserState() {
  const data = localStorage.getItem('stem_quest_state');
  if (!data) {
    localStorage.setItem('stem_quest_state', JSON.stringify(DEFAULT_STATE));
    return DEFAULT_STATE;
  }
  
  const state = JSON.parse(data);
  
  // Verify streak continuity
  const today = new Date().toDateString();
  if (state.lastActiveDate !== today) {
    const lastDate = new Date(state.lastActiveDate);
    const differenceInTime = new Date(today).getTime() - lastDate.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
    
    if (differenceInDays === 1) {
      state.streak += 1;
    } else if (differenceInDays > 1) {
      state.streak = 1; // reset streak if gap is greater than 1 day
    }
    state.lastActiveDate = today;
    localStorage.setItem('stem_quest_state', JSON.stringify(state));
  }
  
  return state;
}

function saveUserState(state) {
  localStorage.setItem('stem_quest_state', JSON.stringify(state));
  updateNavStats();
}

// Add XP and trigger level up if threshold crossed
function addXP(amount) {
  const state = getUserState();
  const oldLevel = state.level;
  state.xp += amount;
  
  // Levels increment per 100 XP
  state.level = Math.floor(state.xp / 100) + 1;
  
  saveUserState(state);
  
  if (state.level > oldLevel) {
    showLevelUpModal(state.level);
  }
}

// Add virtual coins
function addCoins(amount) {
  const state = getUserState();
  state.coins += amount;
  saveUserState(state);
}

// Unlock Badge
function unlockBadge(badgeName) {
  const state = getUserState();
  if (!state.badges.includes(badgeName)) {
    state.badges.push(badgeName);
    saveUserState(state);
    showBadgeUnlockModal(badgeName);
    return true;
  }
  return false;
}

// Update Navbar Stats dynamically
function updateNavStats() {
  const state = getUserState();
  
  const xpVal = document.getElementById('nav-xp-val');
  const streakVal = document.getElementById('nav-streak-val');
  const levelVal = document.getElementById('nav-level-val');
  
  if (xpVal) {
    xpVal.textContent = `${state.xp % 100}/100 XP`;
    // Update badge container dataset for mobile
    xpVal.closest('.stat-badge').setAttribute('data-val', `${state.xp % 100} XP`);
  }
  if (streakVal) {
    streakVal.textContent = `${state.streak} Days`;
    streakVal.closest('.stat-badge').setAttribute('data-val', `${state.streak} Days`);
  }
  if (levelVal) {
    levelVal.textContent = `Lvl ${state.level}`;
    levelVal.closest('.stat-badge').setAttribute('data-val', `Lvl ${state.level}`);
  }
}

// Level Up Modal trigger
function showLevelUpModal(newLevel) {
  triggerConfetti();
  
  // Create modal element if it doesn't exist
  let modal = document.getElementById('level-up-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'level-up-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }
  
  modal.innerHTML = `
    <div class="modal-content">
      <h2 style="font-size: 2.2rem; color: var(--primary); margin-bottom: 1rem;">🎉 Level Up! 🎉</h2>
      <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">Congratulations! You have reached <strong>Level ${newLevel}</strong>!</p>
      <div style="font-size: 4rem; margin-bottom: 1.5rem; animation: rocket-float 2s infinite;">🚀</div>
      <button class="btn btn-primary" onclick="closeModal('level-up-modal')">Awesome! Keep Learning</button>
    </div>
  `;
  
  setTimeout(() => modal.classList.add('active'), 50);
}

// Badge Unlock Modal trigger
function showBadgeUnlockModal(badgeName) {
  triggerConfetti();
  
  let modal = document.getElementById('badge-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'badge-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }
  
  let iconClass = 'fa-medal';
  let badgeColor = 'var(--primary)';
  
  if (badgeName.includes('Math')) {
    iconClass = 'fa-calculator';
    badgeColor = '#6C4DF6';
  } else if (badgeName.includes('Science')) {
    iconClass = 'fa-flask';
    badgeColor = '#3B82F6';
  } else if (badgeName.includes('Coding') || badgeName.includes('Tech')) {
    iconClass = 'fa-laptop-code';
    badgeColor = '#22C55E';
  } else if (badgeName.includes('STEM')) {
    iconClass = 'fa-trophy';
    badgeColor = '#F59E0B';
  }
  
  modal.innerHTML = `
    <div class="modal-content">
      <h2 style="font-size: 2rem; color: var(--warning); margin-bottom: 1rem;">🏅 Achievement Unlocked! 🏅</h2>
      <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">You earned the <strong>${badgeName}</strong> badge!</p>
      <div style="width: 100px; height: 100px; border-radius: 50%; background: ${badgeColor}; color: white; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin: 0 auto 2rem; box-shadow: var(--shadow-lg);">
        <i class="fas ${iconClass}"></i>
      </div>
      <button class="btn btn-primary" onclick="closeModal('badge-modal')">Hooray!</button>
    </div>
  `;
  
  setTimeout(() => modal.classList.add('active'), 50);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
  }
}

// Custom Confetti Engine
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const colors = ['#6C4DF6', '#3B82F6', '#22C55E', '#F59E0B', '#F43F5E'];
  const particles = [];
  
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }
  
  let animationFrame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let complete = true;
    
    particles.forEach((p) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - p.r / 2) * 15;
      
      if (p.y < canvas.height) {
        complete = false;
      }
      
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });
    
    if (!complete) {
      animationFrame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(animationFrame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  
  draw();
}

// AI Tutor Simulation Database
const AI_RESPONSES = {
  gravity: "💡 **Gravity** is an invisible force that pulls objects toward each other. It's what keeps your feet on the ground and causes apples to fall from trees! 🍏 Without gravity, everything would float away into space! The Earth's gravity is what keeps the Moon in orbit around us.",
  atom: "🔬 An **Atom** is the basic building block of all matter in the universe! Everything around you (and you too!) is made of atoms. Atoms are extremely tiny and consist of three smaller particles: **Protons** (positive), **Neutrons** (neutral), and **Electrons** (negative) orbiting the center.",
  coding: "💻 **Coding** (or programming) is how we speak to computers! We write step-by-step instructions in languages like JavaScript or Python to tell the computer exactly what to do. It's like writing a recipe for a robot! 🤖",
  photosynthesis: "🌱 **Photosynthesis** is the magical process plants use to make their own food! They capture light from the Sun, water from the soil, and Carbon Dioxide from the air, and turn them into Glucose (energy) and release **Oxygen** for us to breathe!",
  fraction: "📊 A **Fraction** represents a part of a whole! Think of a delicious pizza cut into 4 equal slices. If you eat 1 slice, you ate 1/4 of the pizza! The top number is the *numerator* (slices eaten) and the bottom is the *denominator* (total slices). 🍕",
  water: "💧 Water is made of two chemical elements: Hydrogen and Oxygen. Its chemical formula is **H₂O**! It exists in three states: Liquid (water), Solid (ice), and Gas (steam/vapor)."
};

// AI Chatbot Interactivity Setup
function initAITutor() {
  const container = document.querySelector('.ai-tutor-container');
  if (!container) return;
  
  // Inject AI Tutor Window HTML if missing
  if (!document.querySelector('.ai-tutor-window')) {
    container.innerHTML += `
      <div class="ai-tutor-window">
        <div class="ai-tutor-header">
          <div class="ai-tutor-info">
            <div class="ai-avatar"><i class="fas fa-robot"></i></div>
            <div>
              <div class="ai-tutor-title">STEM Dost (AI Tutor)</div>
              <span class="ai-tutor-status">Online</span>
            </div>
          </div>
          <button class="ai-close-btn" id="ai-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="ai-chat-history" id="ai-chat-history">
          <div class="chat-bubble assistant">
            Namaste Champion! I am <strong>STEM Dost</strong>, your personal learning partner. 🚀 Ask me any science or math question!
          </div>
        </div>
        <div class="ai-suggestions">
          <div class="ai-suggestion-chip" data-q="What is gravity?">Explain Gravity 🍏</div>
          <div class="ai-suggestion-chip" data-q="What is an atom?">What is an Atom? ⚛️</div>
          <div class="ai-suggestion-chip" data-q="Explain fractions with pizza">Fractions Pizza 🍕</div>
          <div class="ai-suggestion-chip" data-q="What is photosynthesis?">Photosynthesis 🌱</div>
        </div>
        <div class="ai-chat-input-area">
          <input type="text" class="ai-chat-input" id="ai-input" placeholder="Ask STEM Dost..." />
          <button class="ai-send-btn" id="ai-send"><i class="fas fa-paper-plane"></i></button>
        </div>
      </div>
    `;
  }
  
  const bubble = document.getElementById('ai-bubble');
  const windowEl = document.querySelector('.ai-tutor-window');
  const closeBtn = document.getElementById('ai-close');
  const sendBtn = document.getElementById('ai-send');
  const inputEl = document.getElementById('ai-input');
  const chatHistory = document.getElementById('ai-chat-history');
  
  // Toggle AI window
  bubble.addEventListener('click', () => {
    windowEl.classList.toggle('active');
  });
  
  closeBtn.addEventListener('click', () => {
    windowEl.classList.remove('active');
  });
  
  // Send message function
  function handleSendMessage(text) {
    if (!text.trim()) return;
    
    // Add user bubble
    appendChatBubble(text, 'user');
    inputEl.value = '';
    
    // Add typing loader bubble
    const loaderId = 'ai-loader-' + Date.now();
    const loaderBubble = document.createElement('div');
    loaderBubble.id = loaderId;
    loaderBubble.className = 'chat-bubble assistant';
    loaderBubble.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> STEM Dost is thinking...';
    chatHistory.appendChild(loaderBubble);
    chatHistory.scrollTop = chatHistory.scrollHeight;
    
    // Simulate AI response delay
    setTimeout(() => {
      // Remove loader
      const loader = document.getElementById(loaderId);
      if (loader) loader.remove();
      
      // Determine reply text based on keywords
      const cleanText = text.toLowerCase();
      let reply = "";
      
      if (cleanText.includes('gravit')) {
        reply = AI_RESPONSES.gravity;
      } else if (cleanText.includes('atom') || cleanText.includes('particle')) {
        reply = AI_RESPONSES.atom;
      } else if (cleanText.includes('code') || cleanText.includes('program') || cleanText.includes('javascript') || cleanText.includes('python')) {
        reply = AI_RESPONSES.coding;
      } else if (cleanText.includes('photo') || cleanText.includes('plant') || cleanText.includes('leaves')) {
        reply = AI_RESPONSES.photosynthesis;
      } else if (cleanText.includes('fraction') || cleanText.includes('math') || cleanText.includes('numerator')) {
        reply = AI_RESPONSES.fraction;
      } else if (cleanText.includes('water') || cleanText.includes('h2o')) {
        reply = AI_RESPONSES.water;
      } else {
        reply = `⭐ **Wow, what an awesome question!** 

To understand "${text}", remember that everything in STEM connects to real life! 
1. **Explore & Observe**: Try looking at items around you.
2. **Break it down**: Keep asking 'Why'!

Ask me to explain specific concepts like *gravity*, *atoms*, *coding*, *fractions*, or *photosynthesis* for a deep dive!`;
      }
      
      appendChatBubble(reply, 'assistant');
    }, 1200);
  }
  
  function appendChatBubble(content, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    // Support markdown style double-asterisk to bold
    let formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Support newlines
    formatted = formatted.replace(/\n/g, '<br>');
    bubble.innerHTML = formatted;
    chatHistory.appendChild(bubble);
    chatHistory.scrollTop = chatHistory.scrollHeight;
  }
  
  sendBtn.addEventListener('click', () => handleSendMessage(inputEl.value));
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage(inputEl.value);
  });
  
  // Suggestion chips event delegation
  document.querySelectorAll('.ai-suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const question = chip.getAttribute('data-q');
      handleSendMessage(question);
    });
  });
}

// Window Event Listeners & Theme toggle setup
document.addEventListener('DOMContentLoaded', () => {
  // Load State
  getUserState();
  updateNavStats();
  
  // Set theme from local storage
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.querySelector('i').className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    themeBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      themeBtn.querySelector('i').className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
  }
  
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  
  // Sticky navbar logic
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
  
  // Initialize AI Tutor Chat
  initAITutor();
  
  // Create confetti canvas overlay
  if (!document.getElementById('confetti-canvas')) {
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);
  }
});
