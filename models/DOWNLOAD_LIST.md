# Model Download List for Tamil-Learner

## Essential Models to Download

### 1. OCR Models (Tamil Text Recognition)
```bash
# Tesseract Tamil Language Pack
wget https://github.com/tesseract-ocr/tessdata_best/raw/main/tam.traineddata.gz
# Alternative Tamil model
wget https://github.com/tesseract-ocr/tessdata_fast/raw/main/tam.traineddata.gz
```

**Location**: `models/ocr/`

### 2. Text-to-Speech (TTS) Models
```bash
# Festival TTS Model (Festival TTS is compatible with web)
wget https://www.cstr.ed.ac.uk/projects/festival/dist/festvox_kallpc16k.tar.gz
# Alternatively, use Mozilla TTS
git clone https://github.com/mozilla/TTS
```

**Location**: `models/tts/voices/`

### 3. Speech-to-Text (STT) Models
```bash
# OpenAI Whisper (large model recommended for Tamil)
wget https://huggingface.co/openai/whisper-large-v3/resolve/main/model.safetensors
# Or use the Python package:
pip install openai-whisper
```

**Location**: `models/stt/recognition/`

### 4. Language Translation Models
```bash
# mT5 model for translation
wget https://huggingface.co/google/mt5-base/resolve/main/pytorch_model.bin
# For English-Tamil translation specifically
wget https://huggingface.co/Helsinki-NLP/opus-mt-en-ta/resolve/main/pytorch_model.bin
```

**Location**: `models/ai/translation/`

### 5. Code Completion Models (Optional)
```bash
# For future AI coding features
wget https://huggingface.co/codegen-350M-mono/resolve/main/pytorch_model.bin
```

**Location**: `models/ai/code/`

## WebAssembly Compatible Models

For browser-based AI features, consider these WebAssembly-compatible models:

### OCR in Browser
- Tesseract.js with Tamil language data
- File: `tesseract.min.js` + `tam.traineddata`

### Speech Recognition
- Web Speech API (built into browsers)
- Vosk model for offline STT: `vosk-model-small-en-us-0.15`

### Text-to-Speech
- Web Speech API synthesis
- Festival.js for web deployment

## Model Size Considerations

- **Small models** (< 50MB): Store in repository
- **Medium models** (50MB-500MB): Use Git LFS
- **Large models** (> 500MB): Host on external CDN

## Integration Strategy

1. Start with small models for testing
2. Implement lazy loading
3. Use CDN for production models
4. Implement model caching
5. Add fallback for missing models