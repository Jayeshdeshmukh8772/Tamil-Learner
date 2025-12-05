// Streak management system

const STREAK_KEY = 'tlp_streak';
const LAST_ACTIVITY_KEY = 'tlp_last_activity';

function updateStreak() {
  const today = new Date().toDateString();
  const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY);
  const currentStreak = parseInt(localStorage.getItem(STREAK_KEY) || '0');
  
  if (lastActivity === today) {
    // Already updated today
    return currentStreak;
  }
  
  if (!lastActivity) {
    // First time
    localStorage.setItem(STREAK_KEY, '1');
    localStorage.setItem(LAST_ACTIVITY_KEY, today);
    return 1;
  }
  
  const lastDate = new Date(lastActivity);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (lastDate.toDateString() === yesterday.toDateString()) {
    // Consecutive day
    const newStreak = currentStreak + 1;
    localStorage.setItem(STREAK_KEY, newStreak.toString());
    localStorage.setItem(LAST_ACTIVITY_KEY, today);
    return newStreak;
  } else {
    // Streak broken
    localStorage.setItem(STREAK_KEY, '1');
    localStorage.setItem(LAST_ACTIVITY_KEY, today);
    return 1;
  }
}

function getCurrentStreak() {
  return parseInt(localStorage.getItem(STREAK_KEY) || '0');
}

function recordActivity() {
  updateStreak();
  
  // Also update XP
  const currentXP = parseInt(localStorage.getItem('xp') || '0');
  localStorage.setItem('xp', (currentXP + 10).toString());
  
  // Update dashboard if on index page
  if (window.updateDashboardStats) {
    window.updateDashboardStats();
  }
}

// Auto-update streak on page load
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    updateStreak();
    
    // Record activity when user interacts
    ['click', 'keydown'].forEach(event => {
      document.addEventListener(event, () => {
        recordActivity();
      }, { once: true });
    });
  });
}

// Export functions
window.updateStreak = updateStreak;
window.getCurrentStreak = getCurrentStreak;
window.recordActivity = recordActivity;

