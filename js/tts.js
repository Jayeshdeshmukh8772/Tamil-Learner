// Text-to-Speech for Tamil

function speakTamil(text) {
  if (!text) return;
  
  // Stop any ongoing speech
  speechSynthesis.cancel();
  
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ta-IN';
  
  // Get speed from settings
  const speed = parseFloat(localStorage.getItem('audioSpeed') || '1');
  utter.rate = speed;
  utter.pitch = 1;
  utter.volume = 1;
  
  // Try to find Tamil voice
  const voices = speechSynthesis.getVoices();
  const tamilVoice = voices.find(x => x.lang && x.lang.startsWith('ta'));
  if (tamilVoice) {
    utter.voice = tamilVoice;
  }
  
  // Handle errors
  utter.onerror = (event) => {
    console.error('Speech synthesis error:', event);
  };
  
  speechSynthesis.speak(utter);
}

function escapeForSpeech(s) {
  if (!s) return '';
  return s.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

// Wait for voices to load
if (typeof speechSynthesis !== 'undefined') {
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => {
      // Voices loaded
    };
  }
}

// Export
window.speakTamil = speakTamil;
window.escapeForSpeech = escapeForSpeech;
