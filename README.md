# STEM Quest: Gamified STEM Learning Platform

STEM Quest is an interactive, gamified learning platform tailored for rural students (Classes 6–12) to master Science, Technology, Engineering, and Mathematics (STEM) subjects. The application is built entirely as a responsive, serverless client-side application.

---

## 🌟 Key Features

1. **Daily Active Quests**: Completing micro-objectives rewards students with experience points (XP) and coins.
2. **Subject Arenas & Roadmap**: Vertical learning pathways (Mathematics, Science, Technology, Engineering) with progressive level locking.
3. **Timed MCQ Arena**: Puzzles and syllabus-based assessments with countdown timer indicators, correct/incorrect instant visual feedback, star ratings, and score cards.
4. **Rewards Showcase**: Interactive medals showcase (Math Master, Science Explorer, Coding Rookie, STEM Champion), coins dashboard, and dynamic certificate templates.
5. **Printable Achievements**: SVG certificates generated dynamically with the student's name, class, and school, containing simulated verification seals and print commands.
6. **School & Regional Leaderboard**: Rank displays showing peer ranks, filterable by state, district, or active school, highlighting the student's relative position.
7. **STEM Dost (AI Tutor Chatbot)**: Floating learning assistant widget designed to simplify complex STEM concepts (e.g. Gravity, Atoms, Fractions) in child-friendly language.
8. **Responsive Visual Styling**: Supports smooth transitions, micro-interactions, scale animations on hover, light/dark theme switching, and fluid layouts for mobile (320px+) and desktop displays.

---

## 📁 Project File Structure

```text
project/
├── index.html          # Landing page with active daily quests and subject grid
├── courses.html        # Subject roadmap selection dashboards with path unlocking
├── quiz.html           # InteractiveTimed MCQ Arena
├── leaderboard.html    # Peer rankings tables (Statewide, District, School)
├── rewards.html        # Medals showcase and printable diplomas list
├── profile.html        # User data configuration and statistics report card
│
├── css/
│   ├── style.css       # Core HSL variable design system, layout blocks, AI chatbot
│   ├── home.css        # Hero banners, daily quests cards, grid patterns
│   ├── quiz.css        # Timers, correct/incorrect choice styling, result overlays
│   └── responsive.css  # Media queries for tablet and mobile adaptations
│
└── js/
    ├── app.js          # LocalStorage sync, custom level ups, Canvas Confetti, chatbot AI
    ├── quiz.js         # Multiple choice databases, quiz timers, completion states
    ├── rewards.js      # Badges tracker, mock certificate generators
    ├── leaderboard.js  # Competitor rank list sorting and filtering logic
    └── profile.js      # Profile editing, avatar grid highlights, delete progress action
```

---

## 🚀 How to Run Locally

Since STEM Quest runs entirely client-side, **no complex database or compiler servers are required**.

### Option 1: Direct File Launch
Simply double-click the [index.html](file:///c:/blank/index.html) file inside your file browser to open the application in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option 2: Local Web Server
For a more production-like testing environment, run a lightweight HTTP server in the root of the workspace.
If you have `Node.js` installed, run:
```bash
npx http-server ./
```
Or if you have Python:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

---

## 🧪 Testing and Local Storage
* User scores, XP values, coin balances, streaks, custom profiles, and unlocked badges are saved under the `stem_quest_state` key in `localStorage`.
* **Resetting Data**: If you wish to reset all achievements and play from the beginning, navigate to the **Profile** tab, scroll to the bottom "Danger Zone", and select "Delete All My Data".
