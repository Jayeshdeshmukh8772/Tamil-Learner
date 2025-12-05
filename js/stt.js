// Speech-to-Text for Tamil recognition

function normalizeTamil(s) {
  if (!s) return '';
  return s.toLowerCase()
    .replace(/[^\u0B80-\u0BFFa-z0-9 ]+/g, '')
    .trim();
}

function computeSimpleScore(a, b) {
  if (!a || !b) return 0;
  
  // Normalize both strings
  const na = normalizeTamil(a);
  const nb = normalizeTamil(b);
  
  if (na === nb) return 1;
  
  // Token-based similarity
  const tokensA = na.split(/\s+/);
  const tokensB = nb.split(/\s+/);
  
  let matches = 0;
  tokensA.forEach(token => {
    if (tokensB.includes(token)) {
      matches++;
    }
  });
  
  const maxLength = Math.max(tokensA.length, tokensB.length);
  return maxLength > 0 ? matches / maxLength : 0;
}

function recognizeTamilOnce() {
  return new Promise((resolve, reject) => {
    // Check browser support
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      reject(new Error('Speech recognition not supported in this browser. Please use Chrome or Edge.'));
      return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'ta-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      resolve(transcript);
    };
    
    recognition.onerror = (event) => {
      if (event.error === 'no-speech') {
        resolve('');
      } else {
        reject(new Error('Recognition error: ' + event.error));
      }
    };
    
    recognition.onend = () => {
      // Recognition ended
    };
    
    try {
      recognition.start();
    } catch (error) {
      reject(error);
    }
  });
}

// Export functions
window.normalizeTamil = normalizeTamil;
window.computeSimpleScore = computeSimpleScore;
window.recognizeTamilOnce = recognizeTamilOnce;
