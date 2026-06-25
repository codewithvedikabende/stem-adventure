/**
 * STEM Quest - Leaderboard Manager
 * Combines mock student rankings with active user state from local storage.
 * Supports filtering by Statewide, District, and School.
 */

// Mock Student Database
const MOCK_LEADERS = [
  { rank: 1, name: "Priya Patel", xp: 580, school: "Panchayat Model School", district: "Jaipur", avatar: "avatar-girl-1" },
  { rank: 2, name: "Kabir Singh", xp: 490, school: "Saraswati Gyan Mandir", district: "Jaipur", avatar: "avatar-boy-2" },
  { rank: 3, name: "Neha Roy", xp: 420, school: "Vikas High School", district: "Patna", avatar: "avatar-girl-2" },
  { rank: 4, name: "Aditya Verma", xp: 380, school: "Gram Panchayat High School", district: "Patna", avatar: "avatar-boy-3" },
  { rank: 5, name: "Diya Sharma", xp: 350, school: "Ramkrishna High School", district: "Indore", avatar: "avatar-girl-3" },
  { rank: 6, name: "Rohan Das", xp: 310, school: "Saraswati Gyan Mandir", district: "Jaipur", avatar: "avatar-boy-4" },
  { rank: 7, name: "Ananya Sen", xp: 280, school: "Rural Model School", district: "Patna", avatar: "avatar-girl-4" },
  { rank: 8, name: "Amit Yadav", xp: 240, school: "Gram Panchayat High School", district: "Patna", avatar: "avatar-boy-5" },
  { rank: 9, name: "Sneha Nair", xp: 210, school: "Vikas High School", district: "Patna", avatar: "avatar-girl-5" }
];

let activeFilter = 'state'; // state, district, school

function initLeaderboard() {
  renderLeaderboard();
  
  // Set up filter buttons
  const filters = ['state', 'district', 'school'];
  filters.forEach(f => {
    const btn = document.getElementById(`filter-${f}`);
    if (btn) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sub-select-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = f;
        renderLeaderboard();
      });
    }
  });

  // Search input event
  const searchInput = document.getElementById('leaderboard-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderLeaderboard(searchInput.value.toLowerCase());
    });
  }
}

function renderLeaderboard(searchQuery = '') {
  const state = getUserState();
  
  // Assemble full student list including logged-in user
  let fullList = [...MOCK_LEADERS];
  
  // Check if active user is already in mock (by name). If not, append user state.
  const userExists = fullList.some(item => item.name === state.profile.name);
  if (!userExists) {
    fullList.push({
      rank: 99, // temporary rank
      name: state.profile.name,
      xp: state.xp,
      school: state.profile.school,
      district: "Jaipur", // default user district
      avatar: state.profile.avatar,
      isCurrentUser: true
    });
  } else {
    // Update user XP in list
    fullList = fullList.map(item => {
      if (item.name === state.profile.name) {
        return { ...item, xp: state.xp, isCurrentUser: true };
      }
      return item;
    });
  }
  
  // Sort list by XP descending
  fullList.sort((a, b) => b.xp - a.xp);
  
  // Assign ranking numbers based on sorted order
  fullList.forEach((student, index) => {
    student.rank = index + 1;
  });
  
  // Apply scope filtering
  let filteredList = fullList;
  if (activeFilter === 'district') {
    // Filter to matches with user's district
    const userDistrict = "Jaipur";
    filteredList = fullList.filter(item => item.district === userDistrict);
  } else if (activeFilter === 'school') {
    // Filter to matches with user's school
    filteredList = fullList.filter(item => item.school === state.profile.school);
  }
  
  // Apply search query filter
  if (searchQuery) {
    filteredList = filteredList.filter(item => 
      item.name.toLowerCase().includes(searchQuery) || 
      item.school.toLowerCase().includes(searchQuery)
    );
  }

  // Draw Top 3 podium
  drawPodium(filteredList);
  
  // Draw tabular list for rank 4 onwards
  drawTableList(filteredList);
}

function drawPodium(list) {
  const podiumContainer = document.getElementById('podium-container');
  if (!podiumContainer) return;
  
  podiumContainer.innerHTML = '';
  
  // Get top 3 elements
  const podiumStudents = list.slice(0, 3);
  
  // Reorder them so rank 2 is Left, rank 1 is Center, rank 3 is Right
  const visualOrder = [];
  if (podiumStudents[1]) visualOrder.push(podiumStudents[1]); // 2nd
  if (podiumStudents[0]) visualOrder.push(podiumStudents[0]); // 1st
  if (podiumStudents[2]) visualOrder.push(podiumStudents[2]); // 3rd
  
  if (podiumStudents.length === 0) {
    podiumContainer.style.display = 'none';
    return;
  }
  
  podiumContainer.style.display = 'flex';
  
  visualOrder.forEach(student => {
    let medalColor = '';
    let podiumHeight = '';
    let iconClass = '';
    
    if (student.rank === 1) {
      medalColor = '#F59E0B'; // Gold
      podiumHeight = '180px';
      iconClass = 'fa-crown';
    } else if (student.rank === 2) {
      medalColor = '#94A3B8'; // Silver
      podiumHeight = '140px';
      iconClass = 'fa-medal';
    } else if (student.rank === 3) {
      medalColor = '#B45309'; // Bronze
      podiumHeight = '110px';
      iconClass = 'fa-award';
    }
    
    const isUser = student.isCurrentUser ? 'border: 2px solid var(--primary);' : '';
    
    podiumContainer.innerHTML += `
      <div class="podium-card" style="display: flex; flex-direction: column; align-items: center; width: 150px; text-align: center;">
        <div style="position: relative; margin-bottom: 0.5rem;">
          <div style="width: 70px; height: 70px; border-radius: 50%; background: var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; overflow: hidden; ${isUser}">
            <i class="fas fa-user" style="color: var(--text-muted);"></i>
          </div>
          <div style="position: absolute; bottom: -5px; right: -5px; width: 28px; height: 28px; border-radius: 50%; background: ${medalColor}; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 800; border: 2px solid var(--card-bg);">
            <i class="fas ${iconClass}"></i>
          </div>
        </div>
        <h4 style="font-size: 0.95rem; font-weight: 800; margin-bottom: 0.1rem; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; width: 100%;">${student.name}</h4>
        <span style="font-size: 0.75rem; color: var(--text-muted); text-overflow: ellipsis; white-space: nowrap; overflow: hidden; width: 100%; margin-bottom: 0.4rem;">${student.school}</span>
        
        <div class="podium-column" style="width: 100%; height: ${podiumHeight}; background: linear-gradient(180deg, hsla(var(--primary-hsl), 0.15) 0%, hsla(var(--primary-hsl), 0.05) 100%); border-top-left-radius: var(--radius-md); border-top-right-radius: var(--radius-md); display: flex; flex-direction: column; justify-content: center; align-items: center; border: 1px solid var(--border-color); border-bottom: none;">
          <span style="font-weight: 800; font-size: 1.1rem; color: var(--primary);">Rank ${student.rank}</span>
          <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted);">${student.xp} XP</span>
        </div>
      </div>
    `;
  });
}

function drawTableList(list) {
  const tableBody = document.getElementById('leaderboard-tbody');
  if (!tableBody) return;
  
  tableBody.innerHTML = '';
  
  // Show ranks 4 onwards (or show everything if podium is hidden)
  const isPodiumVisible = list.length >= 3;
  const tableData = isPodiumVisible ? list.slice(3) : list;
  
  if (tableData.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No other entries found in this scope!
        </td>
      </tr>
    `;
    return;
  }
  
  tableData.forEach(student => {
    const rowClass = student.isCurrentUser ? 'class="current-user-row"' : '';
    
    tableBody.innerHTML += `
      <tr ${rowClass}>
        <td style="font-weight: 800;">#${student.rank}</td>
        <td>
          <div style="display: flex; align-items: center; gap: 0.8rem;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">
              <i class="fas fa-user" style="color: var(--text-muted); font-size: 0.9rem;"></i>
            </div>
            <span style="font-weight: 700;">${student.name} ${student.isCurrentUser ? '<span style="font-size:0.75rem; background: var(--primary); color: white; padding: 0.1rem 0.4rem; border-radius: 50px; margin-left: 0.4rem;">You</span>' : ''}</span>
          </div>
        </td>
        <td style="color: var(--text-muted);">${student.school}</td>
        <td style="font-weight: 800; color: var(--primary);">${student.xp} XP</td>
      </tr>
    `;
  });
}

// Initializer Hook
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('leaderboard-tbody')) {
    initLeaderboard();
  }
});
