/**
 * STEM Quest - Quiz Engine
 * Manages Quiz Database, Timer loops, Selection feedback, and XP/Badge unlocks
 */

const QUIZ_DB = {
  math: {
    1: {
      title: "Fun with Numbers",
      questions: [
        { q: "If you have 3 bags of marbles, and each bag has 5 marbles, how many marbles do you have in total?", o: ["10 marbles", "12 marbles", "15 marbles", "20 marbles"], a: 2 },
        { q: "What is the next number in this sequence: 3, 6, 12, 24, ___?", o: ["30", "36", "48", "60"], a: 2 },
        { q: "What is 25% of 80?", o: ["10", "20", "30", "40"], a: 1 }
      ]
    },
    2: {
      title: "Pizza Fractions",
      questions: [
        { q: "If a pizza is cut into 8 equal slices and you eat 3, what fraction of the pizza is remaining?", o: ["3/8", "5/8", "1/2", "8/8"], a: 1 },
        { q: "Which of the following fractions is equivalent to 1/2?", o: ["2/4", "3/8", "4/10", "1/3"], a: 0 },
        { q: "Solve: 2/5 + 1/5 = ___", o: ["3/10", "2/5", "3/5", "1/5"], a: 2 }
      ]
    },
    3: {
      title: "Alge-Blast Operations",
      questions: [
        { q: "If x + 7 = 15, what is the value of x?", o: ["5", "7", "8", "15"], a: 2 },
        { q: "Solve for y: 3y = 27", o: ["6", "9", "12", "18"], a: 1 },
        { q: "If a = 4 and b = 5, what is the value of 2a + b?", o: ["13", "14", "15", "16"], a: 0 }
      ]
    }
  },
  science: {
    1: {
      title: "Green Energy & Plants",
      questions: [
        { q: "What gas do plants absorb from the air to perform photosynthesis?", o: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], a: 1 },
        { q: "What is the green pigment in plant leaves that captures sunlight called?", o: ["Chlorophyll", "Cytoplasm", "Cellulose", "Chloroplast"], a: 0 },
        { q: "What vital gas do plants release into the air for humans and animals?", o: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Water Vapor"], a: 2 }
      ]
    },
    2: {
      title: "Forces of Motion",
      questions: [
        { q: "What invisible force pulls objects down to the ground when dropped?", o: ["Friction", "Magnetism", "Gravity", "Elasticity"], a: 2 },
        { q: "What force opposes motion when two solid surfaces slide against each other?", o: ["Gravity", "Friction", "Tension", "Air Resistance"], a: 1 },
        { q: "Why is it much easier to slide a heavy box on slippery ice than on rough soil?", o: ["Ice has more gravity", "Soil has less friction", "Ice has less friction", "Soil has more gravity"], a: 2 }
      ]
    },
    3: {
      title: "Atom Chemistry",
      questions: [
        { q: "Which particle inside an atom carries a positive electrical charge?", o: ["Electron", "Neutron", "Proton", "Atom"], a: 2 },
        { q: "What extremely tiny particles orbit around the nucleus of an atom?", o: ["Protons", "Electrons", "Neutrons", "Molecules"], a: 1 },
        { q: "What is the dense center of an atom called?", o: ["Cell", "Orbit", "Core", "Nucleus"], a: 3 }
      ]
    }
  },
  technology: {
    1: {
      title: "Inside the Computer",
      questions: [
        { q: "What component is widely known as the 'Brain' of a computer?", o: ["RAM", "Hard Disk Drive", "CPU", "Monitor"], a: 2 },
        { q: "Which of the following is considered an Input device?", o: ["Printer", "Monitor", "Keyboard", "Speaker"], a: 2 },
        { q: "What basic numbers does a computer use in binary code?", o: ["1 and 2", "0 and 1", "0 to 9", "A and B"], a: 1 }
      ]
    },
    2: {
      title: "The Coding Loop",
      questions: [
        { q: "In programming, what structure do we use to repeat a block of code multiple times?", o: ["Variable", "Loop", "If statement", "Function"], a: 1 },
        { q: "What is a step-by-step set of instructions to solve a problem called?", o: ["Algorithm", "Database", "Browser", "Compiler"], a: 0 },
        { q: "If a loop repeats 5 times, how many times will a line inside it execute?", o: ["1 time", "4 times", "5 times", "10 times"], a: 2 }
      ]
    },
    3: {
      title: "Web Explorer",
      questions: [
        { q: "What does 'WWW' stand for in web browsers?", o: ["World Wide Web", "World Wide Work", "Web World Wide", "Web Window Word"], a: 0 },
        { q: "What is the unique address of a webpage called (e.g. www.google.com)?", o: ["IP Address", "URL", "HTML", "DNS"], a: 1 },
        { q: "Which coding language is primarily used to structure content on a webpage?", o: ["Python", "C++", "HTML", "Java"], a: 2 }
      ]
    }
  },
  engineering: {
    1: {
      title: "Gears and Levers",
      questions: [
        { q: "Which simple machine uses a wheel with a grooved rope to lift heavy materials easily?", o: ["Lever", "Pulley", "Wedge", "Screw"], a: 1 },
        { q: "What is the pivot point on a lever called?", o: ["Fulcrum", "Load", "Effort", "Axle"], a: 0 },
        { q: "Which tool works on the principle of a lever?", o: ["Seesaw", "Wheelbarrow", "Scissors", "All of the above"], a: 3 }
      ]
    },
    2: {
      title: "Bridge Architect",
      questions: [
        { q: "Which geometric shape is the strongest and most commonly utilized in truss bridges?", o: ["Square", "Circle", "Triangle", "Hexagon"], a: 2 },
        { q: "What force squeezes or pushes structural members of a bridge together?", o: ["Tension", "Compression", "Torsion", "Shear"], a: 1 },
        { q: "What force pulls or stretches structural parts of a bridge apart?", o: ["Tension", "Compression", "Gravity", "Friction"], a: 0 }
      ]
    },
    3: {
      title: "Solar Power Grids",
      questions: [
        { q: "What device converts light energy from the sun directly into clean electricity?", o: ["Generator", "Wind Turbine", "Solar Panel", "Inverter"], a: 2 },
        { q: "Where does a solar grid system store excess power generated during sunny hours?", o: ["Inverter", "Generator", "Battery Bank", "Solar Cell"], a: 2 },
        { q: "Solar energy is an example of what type of resource?", o: ["Non-renewable", "Renewable", "Fossil Fuel", "Nuclear"], a: 1 }
      ]
    }
  }
};

// Quiz state parameters
let activeSubject = 'math';
let activeLevel = 1;
let currentQuestionIndex = 0;
let quizQuestions = [];
let quizScore = 0;
let secondsRemaining = 15;
let timerInterval = null;
let optionSelected = false;

function initQuizArena() {
  const urlParams = new URLSearchParams(window.location.search);
  const subParam = urlParams.get('subject');
  const lvlParam = parseInt(urlParams.get('level'));
  
  if (subParam && QUIZ_DB[subParam]) {
    activeSubject = subParam;
  }
  if (lvlParam && QUIZ_DB[activeSubject][lvlParam]) {
    activeLevel = lvlParam;
  }
  
  const dbEntry = QUIZ_DB[activeSubject][activeLevel];
  quizQuestions = dbEntry.questions;
  
  // Set Subject and Level title in header
  const titleEl = document.getElementById('arena-title');
  if (titleEl) {
    titleEl.textContent = `${activeSubject.toUpperCase()} - Level ${activeLevel}: ${dbEntry.title}`;
  }
  
  currentQuestionIndex = 0;
  quizScore = 0;
  loadQuestion();
}

function loadQuestion() {
  optionSelected = false;
  secondsRemaining = 15;
  
  // Update indicators
  document.getElementById('current-q-index').textContent = currentQuestionIndex + 1;
  document.getElementById('total-q-count').textContent = quizQuestions.length;
  
  const pct = Math.round(((currentQuestionIndex) / quizQuestions.length) * 100);
  document.getElementById('quiz-progress-bar-fill').style.width = `${pct}%`;
  
  const questionObj = quizQuestions[currentQuestionIndex];
  
  // Render question text
  document.getElementById('quiz-question').innerHTML = questionObj.q;
  
  // Render options list
  const optionsContainer = document.getElementById('quiz-options-list');
  optionsContainer.innerHTML = '';
  
  questionObj.o.forEach((optText, index) => {
    const letters = ['A', 'B', 'C', 'D'];
    optionsContainer.innerHTML += `
      <button class="quiz-option" onclick="handleOptionSelect(${index})" id="opt-${index}">
        <span class="quiz-option-text">${optText}</span>
        <span class="quiz-option-letter">${letters[index]}</span>
      </button>
    `;
  });
  
  // Start Timer Loop
  resetTimerBar();
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  const timerBar = document.getElementById('quiz-timer-bar');
  timerBar.style.width = '100%';
  timerBar.style.backgroundColor = 'var(--success)';
  
  timerInterval = setInterval(() => {
    secondsRemaining--;
    const percentage = (secondsRemaining / 15) * 100;
    timerBar.style.width = `${percentage}%`;
    
    if (secondsRemaining <= 5) {
      timerBar.style.backgroundColor = 'var(--danger)';
    } else if (secondsRemaining <= 10) {
      timerBar.style.backgroundColor = 'var(--warning)';
    }
    
    if (secondsRemaining <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function resetTimerBar() {
  const timerBar = document.getElementById('quiz-timer-bar');
  timerBar.style.width = '100%';
  timerBar.style.backgroundColor = 'var(--success)';
}

function handleOptionSelect(selectedIndex) {
  if (optionSelected) return; // Prevent double taps
  optionSelected = true;
  clearInterval(timerInterval);
  
  const questionObj = quizQuestions[currentQuestionIndex];
  const correctIndex = questionObj.a;
  
  // Highlight correct and selected options
  const selectedBtn = document.getElementById(`opt-${selectedIndex}`);
  const correctBtn = document.getElementById(`opt-${correctIndex}`);
  
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.classList.add('disabled');
  });
  
  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add('correct');
    selectedBtn.querySelector('.quiz-option-letter').innerHTML = '<i class="fas fa-check"></i>';
    quizScore++;
  } else {
    selectedBtn.classList.add('incorrect');
    selectedBtn.querySelector('.quiz-option-letter').innerHTML = '<i class="fas fa-times"></i>';
    correctBtn.classList.add('correct');
    correctBtn.querySelector('.quiz-option-letter').innerHTML = '<i class="fas fa-check"></i>';
  }
  
  // Wait and load next question
  setTimeout(() => {
    proceedNext();
  }, 1800);
}

function handleTimeout() {
  optionSelected = true;
  const questionObj = quizQuestions[currentQuestionIndex];
  const correctIndex = questionObj.a;
  
  // Highlight correct answer and show timeout
  const correctBtn = document.getElementById(`opt-${correctIndex}`);
  if (correctBtn) {
    correctBtn.classList.add('correct');
    correctBtn.querySelector('.quiz-option-letter').innerHTML = '<i class="fas fa-check"></i>';
  }
  
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.classList.add('disabled');
  });
  
  // Visual banner for Timeout can be added if required, let's proceed to next
  setTimeout(() => {
    proceedNext();
  }, 1800);
}

function proceedNext() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    showCompletionSummary();
  }
}

function showCompletionSummary() {
  const state = getUserState();
  const maxScore = quizQuestions.length;
  
  // Calculate star rating
  let stars = 0;
  if (quizScore === maxScore) stars = 3;
  else if (quizScore >= 2) stars = 2;
  else if (quizScore >= 1) stars = 1;
  
  // Calculate rewards
  const xpReward = quizScore * 10; // 10 XP per correct answer
  const coinReward = quizScore * 5; // 5 coins per correct answer
  
  // Update State in LocalStorage
  const quizId = `${activeSubject}_lvl_${activeLevel}`;
  if (!state.completedQuizzes.includes(quizId)) {
    state.completedQuizzes.push(quizId);
  }
  
  saveUserState(state); // Sync storage
  addXP(xpReward);
  addCoins(coinReward);
  
  // Check badge unlocks (Completed Level 3)
  let unlockedBadgeName = null;
  if (activeLevel === 3 && quizScore >= 2) {
    if (activeSubject === 'math') unlockedBadgeName = "Math Master";
    if (activeSubject === 'science') unlockedBadgeName = "Science Explorer";
    if (activeSubject === 'technology') unlockedBadgeName = "Coding Rookie";
    if (activeSubject === 'engineering') unlockedBadgeName = "STEM Champion";
    
    if (unlockedBadgeName) {
      unlockBadge(unlockedBadgeName);
    }
  }
  
  // Create Modal HTML
  let modal = document.getElementById('quiz-finished-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'quiz-finished-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }
  
  // Stars visual render
  let starsHTML = '';
  for (let i = 1; i <= 3; i++) {
    if (i <= stars) {
      starsHTML += '<i class="fas fa-star"></i>';
    } else {
      starsHTML += '<i class="far fa-star star-empty"></i>';
    }
  }
  
  // Check next level eligibility
  const nextLvlNum = activeLevel + 1;
  const hasNextLvl = QUIZ_DB[activeSubject][nextLvlNum] !== undefined;
  
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 460px; animation: scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
      <h2 style="font-size: 2rem; color: var(--primary); margin-bottom: 0.5rem;">Mission Complete!</h2>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">Subject: ${activeSubject.toUpperCase()} - Level ${activeLevel}</p>
      
      <div class="completion-stars">
        ${starsHTML}
      </div>
      
      <p style="font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem;">
        Score: <span style="color: var(--primary);">${quizScore}/${maxScore}</span> Correct Answers!
      </p>
      
      <div class="completion-rewards-summary">
        <div class="reward-summary-pill" style="color: var(--primary); border-color: hsla(var(--primary-hsl), 0.3);">
          <i class="fas fa-star"></i> +${xpReward} XP
        </div>
        <div class="reward-summary-pill" style="color: var(--warning); border-color: hsla(var(--warning-hsl), 0.3);">
          <i class="fas fa-coins"></i> +${coinReward} Coins
        </div>
      </div>
      
      ${unlockedBadgeName ? `
        <div style="background: var(--warning-glow); border: 1px dashed var(--warning); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1.5rem;">
          <h4 style="color: var(--warning); font-weight: 800; font-size: 0.95rem; margin-bottom: 0.2rem;">🏆 Badge Unlocked!</h4>
          <p style="font-size: 0.85rem; font-weight: 600;">You earned the "${unlockedBadgeName}" Badge!</p>
        </div>
      ` : ''}

      <div style="display: flex; flex-direction: column; gap: 0.8rem; width: 100%;">
        ${hasNextLvl && quizScore >= 2 ? `
          <button class="btn btn-primary" onclick="location.href='quiz.html?subject=${activeSubject}&level=${nextLvlNum}'">
            <i class="fas fa-arrow-right"></i> Play Level ${nextLvlNum}
          </button>
        ` : ''}
        <button class="btn btn-secondary" onclick="location.href='courses.html?subject=${activeSubject}'">
          <i class="fas fa-map"></i> Back to Learning Path
        </button>
        <button class="btn" style="background: none; border: none; box-shadow: none; color: var(--text-muted); font-size: 0.9rem;" onclick="location.reload()">
          <i class="fas fa-redo"></i> Play Again
        </button>
      </div>
    </div>
  `;
  
  setTimeout(() => {
    modal.classList.add('active');
    if (quizScore > 0) {
      triggerConfetti();
    }
  }, 100);
}

// Attach initializer
document.addEventListener('DOMContentLoaded', () => {
  // If we are on the quiz page, launch!
  if (document.getElementById('quiz-arena-root')) {
    initQuizArena();
  }
});
