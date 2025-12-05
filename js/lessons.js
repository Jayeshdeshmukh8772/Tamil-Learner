// 10-Day Course Lessons Data

// Load lessons from JSON file or use default
if (typeof fetch !== 'undefined') {
  // Try to load from JSON file
  fetch('data/lessons.json')
    .then(response => response.json())
    .then(data => {
      window.__LESSONS = data;
    })
    .catch(() => {
      // Fallback to default
      window.__LESSONS = {
        'Day 1 - Greetings': ['Good morning', 'Good afternoon', 'Good evening', 'Thank you', 'Please'],
        'Day 2 - Self Introduction': ['My name is...', 'What is your name?', 'I am from...', 'Where are you from?', 'Nice to meet you'],
        'Day 3 - Travel': ['Put the meter', 'How much is the fare?', 'Stop here', 'Where is the hospital?', 'Go straight'],
        'Day 4 - Food': ['I am vegetarian', 'Is it spicy?', 'Less spicy please', 'I want water', 'The bill please'],
        'Day 5 - Shopping': ['How much is this?', 'What is the price?', 'Too expensive', 'Show other colors', 'Do you accept cards?'],
        'Day 6 - PG & Accommodation': ['No water', 'No electricity', 'Power cut', 'The room is dirty', 'Clean the room'],
        'Day 7 - Emergency': ['I need help', 'Call the police', 'Call an ambulance', 'I am not feeling well', 'I need a doctor'],
        'Day 8 - Social & Communication': ['Speak slowly', 'I don\'t understand', 'Can you repeat?', 'I don\'t know Tamil', 'I know a little Tamil'],
        'Day 9 - Numbers & Time': ['One', 'Two', 'Three', 'What time is it?', 'Morning', 'Evening'],
        'Day 10 - Revision': ['Review all previous lessons', 'Practice common phrases', 'Test your knowledge']
      };
    });
} else {
  // Default lessons if fetch is not available
  window.__LESSONS = {
    'Day 1 - Greetings': ['Good morning', 'Good afternoon', 'Good evening', 'Thank you', 'Please'],
    'Day 2 - Self Introduction': ['My name is...', 'What is your name?', 'I am from...', 'Where are you from?', 'Nice to meet you'],
    'Day 3 - Travel': ['Put the meter', 'How much is the fare?', 'Stop here', 'Where is the hospital?', 'Go straight'],
    'Day 4 - Food': ['I am vegetarian', 'Is it spicy?', 'Less spicy please', 'I want water', 'The bill please'],
    'Day 5 - Shopping': ['How much is this?', 'What is the price?', 'Too expensive', 'Show other colors', 'Do you accept cards?'],
    'Day 6 - PG & Accommodation': ['No water', 'No electricity', 'Power cut', 'The room is dirty', 'Clean the room'],
    'Day 7 - Emergency': ['I need help', 'Call the police', 'Call an ambulance', 'I am not feeling well', 'I need a doctor'],
    'Day 8 - Social & Communication': ['Speak slowly', 'I don\'t understand', 'Can you repeat?', 'I don\'t know Tamil', 'I know a little Tamil'],
    'Day 9 - Numbers & Time': ['One', 'Two', 'Three', 'What time is it?', 'Morning', 'Evening'],
    'Day 10 - Revision': ['Review all previous lessons', 'Practice common phrases', 'Test your knowledge']
  };
}
