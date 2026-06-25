/**
 * STEM Quest - Profile Manager
 * Controls avatar highlighting, user detail saving, progress audits, and database resetting.
 */

const AVATARS_DB = [
  { id: "avatar-astronaut", icon: "fa-user-astronaut", label: "Astro" },
  { id: "avatar-ninja", icon: "fa-user-ninja", label: "Ninja" },
  { id: "avatar-graduate", icon: "fa-user-graduate", label: "Scholar" },
  { id: "avatar-robot", icon: "fa-robot", label: "Dost Bot" },
  { id: "avatar-scientist", icon: "fa-user-doctor", label: "Scientist" }
];

let selectedAvatarId = "avatar-graduate";

function initProfilePage() {
  loadProfileData();
  renderAvatarSelector();
}

function loadProfileData() {
  const state = getUserState();
  
  // Fill profile form
  document.getElementById('prof-name-input').value = state.profile.name;
  document.getElementById('prof-school-input').value = state.profile.school;
  document.getElementById('prof-class-select').value = state.profile.classLevel;
  
  selectedAvatarId = state.profile.avatar || "avatar-graduate";
  
  // Draw Stats Panels
  document.getElementById('stats-xp').textContent = state.xp;
  document.getElementById('stats-coins').textContent = state.coins;
  document.getElementById('stats-streak').textContent = `${state.streak} Days`;
  document.getElementById('stats-quizzes-count').textContent = state.completedQuizzes.length;
  
  // Render XP level status bar
  const levelXp = state.xp % 100;
  document.getElementById('profile-xp-progress-bar').style.width = `${levelXp}%`;
  document.getElementById('profile-level-txt').textContent = `Level ${state.level}`;
  document.getElementById('profile-xp-txt').textContent = `${levelXp}/100 XP to next Level`;
  
  // Completed subjects list
  const completedList = document.getElementById('completed-quizzes-list');
  if (completedList) {
    completedList.innerHTML = '';
    
    if (state.completedQuizzes.length === 0) {
      completedList.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem; font-style:italic;">No levels completed yet. Start your first subject challenge!</p>';
    } else {
      state.completedQuizzes.forEach(quizId => {
        // parse ID like math_lvl_1
        const parts = quizId.split('_');
        const subject = parts[0].toUpperCase();
        const levelNum = parts[2];
        
        completedList.innerHTML += `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 0.8rem; background: var(--bg); border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 700;">
            <span><i class="fas fa-circle-check" style="color: var(--success); margin-right: 0.5rem;"></i> ${subject} - Level ${levelNum}</span>
            <span style="color: var(--success);">Mastered</span>
          </div>
        `;
      });
    }
  }
}

function renderAvatarSelector() {
  const container = document.getElementById('avatars-grid-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  AVATARS_DB.forEach(av => {
    const isActive = av.id === selectedAvatarId ? 'active' : '';
    
    container.innerHTML += `
      <div class="avatar-option-card ${isActive}" onclick="selectAvatar('${av.id}')" id="av-card-${av.id}">
        <div class="avatar-option-circle">
          <i class="fas ${av.icon}"></i>
        </div>
        <span>${av.label}</span>
      </div>
    `;
  });
  
  updateBigAvatarIcon();
}

function selectAvatar(avatarId) {
  selectedAvatarId = avatarId;
  document.querySelectorAll('.avatar-option-card').forEach(card => card.classList.remove('active'));
  document.getElementById(`av-card-${avatarId}`).classList.add('active');
  updateBigAvatarIcon();
}

function updateBigAvatarIcon() {
  const bigIcon = document.getElementById('big-avatar-icon');
  if (!bigIcon) return;
  
  const av = AVATARS_DB.find(x => x.id === selectedAvatarId) || AVATARS_DB[2];
  bigIcon.className = `fas ${av.icon}`;
}

function saveProfile(event) {
  event.preventDefault();
  
  const state = getUserState();
  
  const newName = document.getElementById('prof-name-input').value.trim();
  const newSchool = document.getElementById('prof-school-input').value.trim();
  const newClass = document.getElementById('prof-class-select').value;
  
  if (!newName) {
    alert("Please fill in your name!");
    return;
  }
  
  state.profile = {
    name: newName,
    school: newSchool || "Rural School",
    classLevel: newClass,
    avatar: selectedAvatarId
  };
  
  saveUserState(state);
  
  // Show save feedback
  const saveBtn = document.getElementById('save-profile-btn');
  const origText = saveBtn.innerHTML;
  saveBtn.className = 'btn btn-success';
  saveBtn.innerHTML = '<i class="fas fa-check-circle"></i> Profile Saved!';
  saveBtn.disabled = true;
  
  setTimeout(() => {
    saveBtn.className = 'btn btn-primary';
    saveBtn.innerHTML = origText;
    saveBtn.disabled = false;
  }, 2000);
}

// Reset Progress logic
function triggerResetProgress() {
  const confirm1 = confirm("⚠️ Are you sure you want to reset your STEM Quest profile?\nThis will permanently delete your Level, XP, Coins, and Unlocked Badges!");
  
  if (confirm1) {
    const confirm2 = confirm("🚨 Double check! This action CANNOT be undone! Do you still want to delete all progress data?");
    if (confirm2) {
      localStorage.removeItem('stem_quest_state');
      location.reload();
    }
  }
}

// Attach initializers
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('prof-name-input')) {
    initProfilePage();
  }
});
