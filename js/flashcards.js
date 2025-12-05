/* Enhanced SM-2 flashcard engine with flip animation and stats */

const FC_KEY = 'tlp_flashcards';

function seedFlashcards() {
  if (localStorage.getItem(FC_KEY)) return;
  const cards = TAMIL_DATA.map(w => ({
    id: w.id,
    ef: 2.5,
    interval: 0,
    reps: 0,
    due: Date.now(),
    ease: 2.5
  }));
  localStorage.setItem(FC_KEY, JSON.stringify(cards));
}

function pickCard() {
  const cards = JSON.parse(localStorage.getItem(FC_KEY) || '[]');
  const now = Date.now();
  const due = cards.filter(c => c.due <= now);
  if (due.length === 0) return null;
  
  // Sort by due date and pick the most overdue
  due.sort((a, b) => a.due - b.due);
  return TAMIL_DATA.find(w => w.id === due[0].id);
}

function gradeCard(id, q) {
  // q: 0=Again, 3=Hard, 4=Good, 5=Easy
  const cards = JSON.parse(localStorage.getItem(FC_KEY) || '[]');
  const c = cards.find(x => x.id === id);
  if (!c) return;
  
  if (q < 3) {
    // Again - reset
    c.reps = 0;
    c.interval = 1;
  } else {
    c.reps += 1;
    if (c.reps === 1) {
      c.interval = 1;
    } else if (c.reps === 2) {
      c.interval = 6;
    } else {
      c.interval = Math.round(c.interval * c.ef);
    }
    
    // Update ease factor (SM-2 algorithm)
    c.ef = c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (c.ef < 1.3) c.ef = 1.3;
  }
  
  c.due = Date.now() + c.interval * 24 * 60 * 60 * 1000;
  localStorage.setItem(FC_KEY, JSON.stringify(cards));
  
  // Update stats
  updateFlashcardStats();
}

function updateFlashcardStats() {
  const cards = JSON.parse(localStorage.getItem(FC_KEY) || '[]');
  const now = Date.now();
  
  const dueCount = cards.filter(c => c.due <= now).length;
  const mastered = cards.filter(c => c.reps >= 3 && c.interval >= 30).length;
  const learning = cards.filter(c => c.reps > 0 && c.reps < 3).length;
  
  const dueEl = document.getElementById('dueCount');
  const masteredEl = document.getElementById('masteredCount');
  const learningEl = document.getElementById('learningCount');
  
  if (dueEl) dueEl.textContent = dueCount;
  if (masteredEl) masteredEl.textContent = mastered;
  if (learningEl) learningEl.textContent = learning;
}

// UI binding
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    seedFlashcards();
    updateFlashcardStats();
    
    const area = document.getElementById('cardArea');
    if (!area) return;
    
    let current = pickCard();
    let isFlipped = false;
    
    function renderCard() {
      if (!current) {
        area.innerHTML = `
          <div class="neo" style="text-align: center; padding: 40px;">
            <div style="font-size: 48px; margin-bottom: 16px;">🎉</div>
            <h3>No cards due today!</h3>
            <p style="color: var(--muted); margin-top: 8px;">Great job! Come back tomorrow for more cards.</p>
          </div>
        `;
        // Disable buttons
        ['btnAgain', 'btnHard', 'btnGood', 'btnEasy'].forEach(id => {
          const btn = document.getElementById(id);
          if (btn) btn.disabled = true;
        });
        return;
      }
      
      const w = TAMIL_DATA.find(x => x.id === current.id);
      if (!w) return;
      
      const showHindi = localStorage.getItem('showHindi') !== 'false';
      const showMarathi = localStorage.getItem('showMarathi') !== 'false';
      
      let meanings = `<div class="phrase-meaning">${w.meaning_en}</div>`;
      if (showHindi && w.meaning_hi) meanings += `<div class="phrase-meaning-hi">${w.meaning_hi}</div>`;
      if (showMarathi && w.meaning_mr) meanings += `<div class="phrase-meaning-mr">${w.meaning_mr}</div>`;
      
      area.innerHTML = `
        <div class="card-flip ${isFlipped ? 'flipped' : ''}">
          <div class="card-front">
            <div class="card-prompt">Click to reveal answer</div>
            <div class="card-question">${w.english}</div>
          </div>
          <div class="card-back" style="display: ${isFlipped ? 'block' : 'none'};">
            <div class="card-answer">${w.tamil}</div>
            <div class="card-details">
              <div class="phrase-trans">${w.transliteration}</div>
              <div class="phrase-hint">${w.pron_hint}</div>
              ${meanings}
            </div>
          </div>
        </div>
      `;
      
      // Enable buttons
      ['btnAgain', 'btnHard', 'btnGood', 'btnEasy'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.disabled = false;
      });
      
      // Add click to flip
      const cardFlip = area.querySelector('.card-flip');
      if (cardFlip && !isFlipped) {
        cardFlip.addEventListener('click', () => {
          isFlipped = true;
          renderCard();
        });
      }
    }
    
    renderCard();
    
    function nextCard(quality) {
      if (!current) return;
      gradeCard(current.id, quality);
      isFlipped = false;
      current = pickCard();
      renderCard();
    }
    
    const btnAgain = document.getElementById('btnAgain');
    const btnHard = document.getElementById('btnHard');
    const btnGood = document.getElementById('btnGood');
    const btnEasy = document.getElementById('btnEasy');
    
    if (btnAgain) btnAgain.onclick = () => nextCard(0);
    if (btnHard) btnHard.onclick = () => nextCard(3);
    if (btnGood) btnGood.onclick = () => nextCard(4);
    if (btnEasy) btnEasy.onclick = () => nextCard(5);
  });
}

// Export functions
window.pickCard = pickCard;
window.gradeCard = gradeCard;
window.updateFlashcardStats = updateFlashcardStats;
