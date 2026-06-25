/**
 * STEM Quest - Rewards & Certificate Generator
 * Tracks user coins, level badges, and compiles custom print-ready SVG certificates.
 */

const BADGES_INFO = {
  "Math Master": { desc: "Master all Math levels including Alge-Blast equations.", icon: "fa-calculator", color: "#6C4DF6" },
  "Science Explorer": { desc: "Discover gravity, plant loops, and molecular structures.", icon: "fa-flask", color: "#3B82F6" },
  "Coding Rookie": { desc: "Write looping instructions and decode networks.", icon: "fa-laptop-code", color: "#22C55E" },
  "STEM Champion": { desc: "Construct bridges, design solar grids, and simple gears.", icon: "fa-trophy", color: "#F59E0B" }
};

function initRewardsCenter() {
  renderRewards();
}

function renderRewards() {
  const state = getUserState();
  
  // Update header text cards
  document.getElementById('reward-xp-total').textContent = state.xp;
  document.getElementById('reward-coins-total').textContent = state.coins;
  document.getElementById('reward-badges-total').textContent = state.badges.length;
  
  // Render Badges grid
  const badgeGrid = document.getElementById('badges-grid');
  if (badgeGrid) {
    badgeGrid.innerHTML = '';
    
    Object.keys(BADGES_INFO).forEach(badgeName => {
      const bInfo = BADGES_INFO[badgeName];
      const isUnlocked = state.badges.includes(badgeName);
      
      const badgeClass = isUnlocked ? 'badge-card-unlocked' : 'badge-card-locked';
      
      badgeGrid.innerHTML += `
        <div class="card badge-show-card ${badgeClass}">
          <div class="badge-icon-box" style="background: ${isUnlocked ? bInfo.color : 'var(--border-color)'};">
            <i class="fas ${bInfo.icon}"></i>
            ${!isUnlocked ? '<div class="badge-lock-overlay"><i class="fas fa-lock"></i></div>' : ''}
          </div>
          <h3>${badgeName}</h3>
          <p>${bInfo.desc}</p>
          <div style="margin-top: auto;">
            ${isUnlocked 
              ? '<span class="status-badge-unlocked"><i class="fas fa-check-circle"></i> Unlocked</span>' 
              : '<span class="status-badge-locked"><i class="fas fa-lock"></i> Locked</span>'
            }
          </div>
        </div>
      `;
    });
  }
  
  // Render Certificate list
  const certList = document.getElementById('certificates-list');
  if (certList) {
    certList.innerHTML = '';
    
    // Check if any badge is unlocked
    const unlockedCertificates = [];
    if (state.badges.includes("Math Master")) unlockedCertificates.push({ subject: "Mathematics", badge: "Math Master" });
    if (state.badges.includes("Science Explorer")) unlockedCertificates.push({ subject: "Science", badge: "Science Explorer" });
    if (state.badges.includes("Coding Rookie")) unlockedCertificates.push({ subject: "Technology", badge: "Coding Rookie" });
    if (state.badges.includes("STEM Champion")) unlockedCertificates.push({ subject: "Engineering", badge: "STEM Champion" });
    
    if (unlockedCertificates.length === 0) {
      certList.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; border: 2px dashed var(--border-color); border-radius: var(--radius-lg); background: var(--card-bg);">
          <i class="fas fa-certificate" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
          <h3>No Certificates Unlocked Yet</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem; max-width: 400px; margin-left: auto; margin-right: auto;">
            Complete Level 3 (the final level) of any subject with 2 or more correct answers to earn a certified diploma!
          </p>
          <a href="courses.html" class="btn btn-primary" style="margin-top: 1.5rem; display: inline-flex;">Explore Subjects</a>
        </div>
      `;
    } else {
      unlockedCertificates.forEach(cert => {
        certList.innerHTML += `
          <div class="card cert-row-card" style="display: flex; align-items: center; justify-content: space-between; padding: 1.5rem; flex-wrap: wrap; gap: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 1.2rem;">
              <div style="width: 50px; height: 50px; border-radius: var(--radius-sm); background: var(--warning-glow); color: var(--warning); display: flex; align-items: center; justify-content: center; font-size: 1.6rem;">
                <i class="fas fa-file-signature"></i>
              </div>
              <div>
                <h4 style="font-size: 1.1rem; font-weight: 800;">Diploma in ${cert.subject}</h4>
                <p style="font-size: 0.85rem; color: var(--text-muted);">Unlocked via "${cert.badge}" achievement</p>
              </div>
            </div>
            <button class="btn btn-primary" onclick="generateSVGDiploma('${state.profile.name}', '${state.profile.school}', '${cert.subject}')">
              <i class="fas fa-eye"></i> View &amp; Print
            </button>
          </div>
        `;
      });
    }
  }
}

// Generate printable modal showing SVG diploma
function generateSVGDiploma(studentName, schoolName, subjectName) {
  let modal = document.getElementById('cert-view-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'cert-view-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }
  
  const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 800px; width: 95%; padding: 2rem; border-radius: var(--radius-lg);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.4rem; font-weight: 800;"><i class="fas fa-certificate"></i> Certified STEM Diploma</h3>
        <button class="theme-toggle" onclick="closeModal('cert-view-modal')" style="border: none;"><i class="fas fa-times"></i></button>
      </div>
      
      <!-- SVG Certificate wrapper -->
      <div id="print-area" style="background: white; border: 1px solid #ddd; padding: 0.5rem; overflow-x: auto;">
        <svg width="700" height="495" viewBox="0 0 700 495" xmlns="http://www.w3.org/2000/svg" style="background: #FFF; font-family: 'Poppins', sans-serif;">
          <!-- Double border -->
          <rect x="15" y="15" width="670" height="465" rx="10" fill="none" stroke="#6C4DF6" stroke-width="6"/>
          <rect x="25" y="25" width="650" height="445" rx="8" fill="none" stroke="#3B82F6" stroke-width="2"/>
          
          <!-- Corner decorations -->
          <path d="M 15 65 L 65 15 M 15 75 L 75 15 M 15 85 L 85 15" stroke="#6C4DF6" stroke-width="2"/>
          <path d="M 685 65 L 635 15 M 685 75 L 625 15 M 685 85 L 615 15" stroke="#6C4DF6" stroke-width="2"/>
          <path d="M 15 430 L 65 480 M 15 420 L 75 480 M 15 410 L 85 480" stroke="#6C4DF6" stroke-width="2"/>
          <path d="M 685 430 L 635 480 M 685 420 L 625 480 M 685 410 L 615 480" stroke="#6C4DF6" stroke-width="2"/>

          <!-- Certificate Header -->
          <g transform="translate(350, 100)" text-anchor="middle">
            <text font-size="34" font-weight="800" fill="#6C4DF6" letter-spacing="2">STEM QUEST</text>
            <text y="30" font-size="14" font-weight="600" fill="#3B82F6" letter-spacing="4">CERTIFICATE OF ACHIEVEMENT</text>
            <line x1="-150" y1="45" x2="150" y2="45" stroke="#3B82F6" stroke-width="2" stroke-dasharray="5 5"/>
          </g>
          
          <!-- Body Text -->
          <g transform="translate(350, 200)" text-anchor="middle">
            <text font-size="14" fill="#666" font-style="italic">This diploma is proudly awarded to</text>
            <text y="38" font-size="24" font-weight="800" fill="#111827">${studentName}</text>
            <text y="62" font-size="13" fill="#666">Student of ${schoolName}</text>
            
            <text y="100" font-size="14" fill="#666">for completing all levels of learning in the</text>
            <text y="128" font-size="18" font-weight="700" fill="#22C55E">${subjectName.toUpperCase()} ARENA</text>
            <text y="152" font-size="13" fill="#666">developing critical scientific inquiry, logic, and problem solving skills.</text>
          </g>
          
          <!-- Bottom elements: QR, signatures -->
          <g transform="translate(70, 390)">
            <!-- Custom SVG Mock QR Code -->
            <rect x="0" y="0" width="50" height="50" fill="none" stroke="#222" stroke-width="2"/>
            <rect x="5" y="5" width="15" height="15" fill="#222"/>
            <rect x="30" y="5" width="15" height="15" fill="#222"/>
            <rect x="5" y="30" width="15" height="15" fill="#222"/>
            <rect x="25" y="25" width="10" height="10" fill="#222"/>
            <rect x="38" y="35" width="7" height="10" fill="#222"/>
            <text x="60" y="28" font-size="9" fill="#999" font-weight="bold">VERIFIED</text>
            <text x="60" y="38" font-size="8" fill="#999">ID: SQ-${subjectName.substring(0,3).toUpperCase()}-${Math.floor(Math.random()*9000)+1000}</text>
          </g>

          <g transform="translate(500, 420)" text-anchor="middle">
            <line x1="-80" y1="0" x2="80" y2="0" stroke="#333" stroke-width="1.5"/>
            <text y="18" font-size="11" font-weight="600" fill="#111827">STEM DOST AI</text>
            <text y="30" font-size="10" fill="#666">Advisory Board Coordinator</text>
          </g>
          
          <g transform="translate(270, 420)" text-anchor="middle">
            <text y="-10" font-family="Brush Script MT, cursive, sans-serif" font-size="20" fill="#3B82F6">STEM Quest</text>
            <line x1="-80" y1="0" x2="80" y2="0" stroke="#333" stroke-width="1.5"/>
            <text y="18" font-size="11" font-weight="600" fill="#111827">Dated: ${currentDate}</text>
          </g>
        </svg>
      </div>

      <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
        <button class="btn btn-secondary" onclick="closeModal('cert-view-modal')">Close</button>
        <button class="btn btn-primary" onclick="printDiploma()"><i class="fas fa-print"></i> Print Diploma</button>
      </div>
    </div>
  `;
  
  setTimeout(() => modal.classList.add('active'), 50);
}

// Print Handler
function printDiploma() {
  const printContents = document.getElementById('print-area').innerHTML;
  const originalContents = document.body.innerHTML;
  
  // Open print dialog for just the SVG
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>Print Diploma</title>
        <style>
          body {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            background-color: white;
          }
          svg {
            max-width: 100%;
            height: auto;
          }
          @page {
            size: landscape;
            margin: 0;
          }
        </style>
      </head>
      <body>
        ${printContents}
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 500);
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

// Hook Rewards initializer
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('badges-grid')) {
    initRewardsCenter();
  }
});
