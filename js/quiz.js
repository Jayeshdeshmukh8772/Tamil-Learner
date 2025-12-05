// Quiz system with multiple question types

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

function initializeQuiz() {
  const startScreen = document.getElementById('quizStart');
  const questionScreen = document.getElementById('quizQuestion');
  const resultScreen = document.getElementById('quizResult');
  
  if (!startScreen) return;
  
  // Setup quiz type buttons
  document.querySelectorAll('.quiz-type-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const quizType = e.target.dataset.type;
      startQuiz(quizType);
    });
  });
}

function startQuiz(type) {
  // Hide start screen, show question screen
  document.getElementById('quizStart').style.display = 'none';
  document.getElementById('quizQuestion').style.display = 'block';
  
  // Generate quiz questions
  currentQuiz = generateQuiz(type, 10); // 10 questions
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  
  showQuestion();
}

function generateQuiz(type, count) {
  const questions = [];
  const phrases = [...TAMIL_DATA];
  
  // Shuffle phrases
  for (let i = phrases.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [phrases[i], phrases[j]] = [phrases[j], phrases[i]];
  }
  
  for (let i = 0; i < Math.min(count, phrases.length); i++) {
    const phrase = phrases[i];
    
    if (type === 'mcq') {
      questions.push(generateMCQ(phrase, phrases));
    } else if (type === 'fill') {
      questions.push(generateFillBlank(phrase));
    } else if (type === 'translation') {
      questions.push(generateTranslation(phrase));
    }
  }
  
  return questions;
}

function generateMCQ(phrase, allPhrases) {
  const wrongAnswers = allPhrases
    .filter(p => p.id !== phrase.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(p => p.english);
  
  const options = [phrase.english, ...wrongAnswers].sort(() => Math.random() - 0.5);
  
  return {
    type: 'mcq',
    question: `What does "${phrase.tamil}" mean?`,
    options: options,
    correct: phrase.english,
    phrase: phrase
  };
}

function generateFillBlank(phrase) {
  const words = phrase.english.split(' ');
  const blankIndex = Math.floor(Math.random() * words.length);
  const blanked = [...words];
  blanked[blankIndex] = '_____';
  
  return {
    type: 'fill',
    question: `Complete: "${blanked.join(' ')}" (Tamil: ${phrase.tamil})`,
    correct: words[blankIndex],
    phrase: phrase
  };
}

function generateTranslation(phrase) {
  return {
    type: 'translation',
    question: `Translate to Tamil: "${phrase.english}"`,
    correct: phrase.tamil,
    phrase: phrase
  };
}

function showQuestion() {
  if (!currentQuiz || currentQuestionIndex >= currentQuiz.length) {
    showResults();
    return;
  }
  
  const question = currentQuiz[currentQuestionIndex];
  const questionContent = document.getElementById('questionContent');
  const quizOptions = document.getElementById('quizOptions');
  const quizAnswer = document.getElementById('quizAnswer');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnNext = document.getElementById('btnNext');
  const progressFill = document.getElementById('progressFill');
  const questionNum = document.getElementById('questionNum');
  const totalQuestions = document.getElementById('totalQuestions');
  
  // Update progress
  const progress = ((currentQuestionIndex + 1) / currentQuiz.length) * 100;
  progressFill.style.width = progress + '%';
  questionNum.textContent = currentQuestionIndex + 1;
  totalQuestions.textContent = currentQuiz.length;
  
  // Reset UI
  quizAnswer.style.display = 'none';
  btnSubmit.style.display = 'inline-block';
  btnNext.style.display = 'none';
  quizOptions.innerHTML = '';
  
  // Show question
  questionContent.textContent = question.question;
  
  // Show options based on type
  if (question.type === 'mcq') {
    question.options.forEach((option, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = option;
      btn.dataset.answer = option;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      quizOptions.appendChild(btn);
    });
  } else if (question.type === 'fill' || question.type === 'translation') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'select-neo';
    input.style.width = '100%';
    input.style.padding = '12px';
    input.id = 'quizInput';
    quizOptions.appendChild(input);
  }
  
  // Setup submit handler
  btnSubmit.onclick = () => checkAnswer(question);
  btnNext.onclick = () => {
    currentQuestionIndex++;
    showQuestion();
  };
}

function checkAnswer(question) {
  let userAnswer = '';
  let isCorrect = false;
  
  if (question.type === 'mcq') {
    const selected = document.querySelector('.quiz-option.selected');
    if (!selected) {
      alert('Please select an answer');
      return;
    }
    userAnswer = selected.dataset.answer;
    isCorrect = userAnswer === question.correct;
  } else {
    const input = document.getElementById('quizInput');
    userAnswer = input.value.trim();
    isCorrect = normalizeAnswer(userAnswer) === normalizeAnswer(question.correct);
  }
  
  // Show result
  const quizAnswer = document.getElementById('quizAnswer');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnNext = document.getElementById('btnNext');
  
  quizAnswer.style.display = 'block';
  btnSubmit.style.display = 'none';
  btnNext.style.display = 'inline-block';
  
  if (isCorrect) {
    score++;
    quizAnswer.innerHTML = `
      <div style="color: #00ff88;">✓ Correct!</div>
      <div style="margin-top: 8px;">${question.phrase.transliteration}</div>
    `;
    quizAnswer.style.borderLeftColor = '#00ff88';
  } else {
    quizAnswer.innerHTML = `
      <div style="color: #ff4d4d;">✗ Incorrect</div>
      <div style="margin-top: 8px;">Correct answer: ${question.correct}</div>
      <div style="margin-top: 4px; color: var(--muted);">${question.phrase.transliteration}</div>
    `;
    quizAnswer.style.borderLeftColor = '#ff4d4d';
  }
  
  // Mark options
  if (question.type === 'mcq') {
    document.querySelectorAll('.quiz-option').forEach(btn => {
      if (btn.dataset.answer === question.correct) {
        btn.classList.add('correct');
      } else if (btn.dataset.answer === userAnswer && !isCorrect) {
        btn.classList.add('incorrect');
      }
    });
  }
  
  userAnswers.push({
    question: question.question,
    userAnswer: userAnswer,
    correct: question.correct,
    isCorrect: isCorrect
  });
}

function normalizeAnswer(str) {
  return str.toLowerCase().trim().replace(/[^\w\s]/g, '');
}

function showResults() {
  document.getElementById('quizQuestion').style.display = 'none';
  document.getElementById('quizResult').style.display = 'block';
  
  const percentage = Math.round((score / currentQuiz.length) * 100);
  document.getElementById('finalScore').textContent = percentage + '%';
  
  // Show details
  const details = document.getElementById('resultDetails');
  details.innerHTML = `
    <div style="margin-bottom: 16px;">
      <strong>Score: ${score} / ${currentQuiz.length}</strong>
    </div>
    <div style="max-height: 300px; overflow-y: auto;">
      ${userAnswers.map((ans, idx) => `
        <div style="margin-bottom: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px;">
          <div style="color: ${ans.isCorrect ? '#00ff88' : '#ff4d4d'}; margin-bottom: 4px;">
            ${ans.isCorrect ? '✓' : '✗'} Question ${idx + 1}
          </div>
          <div style="font-size: 12px; color: var(--muted);">${ans.question}</div>
          ${!ans.isCorrect ? `<div style="font-size: 12px; margin-top: 4px;">Your answer: ${ans.userAnswer}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
  
  // Update XP
  const currentXP = parseInt(localStorage.getItem('xp') || '0');
  localStorage.setItem('xp', (currentXP + score * 5).toString());
  
  // Setup restart
  document.getElementById('btnRestart').onclick = () => {
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizStart').style.display = 'block';
  };
}

// Initialize on page load
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initializeQuiz);
}

