// Main app initialization and dashboard logic

document.addEventListener('DOMContentLoaded', () => {
  // Initialize dashboard if on index page
  if (document.getElementById('categories')) {
    initializeDashboard();
  }
  
  // Add navigation handlers
  setupNavigation();
});

function initializeDashboard() {
  // Update stats
  updateStats();
  
  // Render categories
  renderCategories();
  
  // Render 10-day course preview
  renderCoursePreview();
  
  // Setup quick action buttons
  setupQuickActions();
}

function updateStats() {
  const xp = parseInt(localStorage.getItem('xp') || '0');
  const streak = parseInt(localStorage.getItem('streak') || '0');
  const lessonsDone = parseInt(localStorage.getItem('lessonsDone') || '0');
  
  // Calculate mastered cards
  const flashcards = JSON.parse(localStorage.getItem('tlp_flashcards') || '[]');
  const mastered = flashcards.filter(c => c.reps >= 3 && c.interval >= 30).length;
  
  // Update DOM
  const xpEl = document.getElementById('xp');
  const streakEl = document.getElementById('streak');
  const lessonsEl = document.getElementById('lessonsDone');
  const cardsEl = document.getElementById('cardsMastered');
  
  if (xpEl) animateNumber(xpEl, 0, xp, 1000);
  if (streakEl) animateNumber(streakEl, 0, streak, 1000);
  if (lessonsEl) animateNumber(lessonsEl, 0, lessonsDone, 1000);
  if (cardsEl) animateNumber(cardsEl, 0, mastered, 1000);
}

function animateNumber(element, start, end, duration) {
  const startTime = performance.now();
  const range = end - start;
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.floor(start + range * progress);
    element.textContent = current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

function renderCategories() {
  const container = document.getElementById('categories');
  if (!container) return;
  
  const categories = Array.from(new Set(TAMIL_DATA.map(x => x.category))).sort();
  container.innerHTML = '';
  
  categories.forEach(cat => {
    const count = TAMIL_DATA.filter(x => x.category === cat).length;
    const card = document.createElement('div');
    card.className = 'neo cat-card';
    card.innerHTML = `
      <h4>${cat}</h4>
      <p>${count} phrase${count !== 1 ? 's' : ''}</p>
      <div style="margin-top: 12px;">
        <a class="btn neon" href="learn.html?cat=${encodeURIComponent(cat)}" 
           onclick="localStorage.setItem('selectedCat', decodeURIComponent('${encodeURIComponent(cat)}'))">
          Learn →
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderCoursePreview() {
  const container = document.getElementById('tenDay');
  if (!container || !window.__LESSONS) return;
  
  const lessons = Object.keys(window.__LESSONS).slice(0, 4); // Show first 4 days
  container.innerHTML = lessons.map((key, idx) => {
    const dayNum = idx + 1;
    const topics = Array.isArray(window.__LESSONS[key]) 
      ? window.__LESSONS[key].slice(0, 3).join(', ') 
      : window.__LESSONS[key];
    return `
      <div class="lesson-mini neo">
        <strong>Day ${dayNum}</strong>
        <div style="margin-top: 8px; font-size: 13px; color: var(--muted);">${topics}</div>
      </div>
    `;
  }).join('');
}

function setupQuickActions() {
  // Quick action cards are already in HTML, just ensure they work
  const actionCards = document.querySelectorAll('.action-card');
  actionCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Add click animation
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.style.transform = '';
      }, 150);
    });
  });
}

function setupNavigation() {
  // Add smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Export for use in other modules
window.updateDashboardStats = updateStats;

