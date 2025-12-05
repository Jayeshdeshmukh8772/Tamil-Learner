# Models Directory

This directory is for storing AI/ML model files used by the Tamil-Learner application.

## Supported Model Types

### OCR Models
- Tesseract language data files (`.traineddata`)
- Custom Tamil OCR models
- Preprocessing models

### Text-to-Speech (TTS) Models
- Tamil voice models
- Festival-specific voice models
- Audio generation models

### Speech-to-Text (STT) Models
- Tamil speech recognition models
- Language detection models
- Audio preprocessing models

### AI Enhancement Models
- Code completion models (for future AI features)
- Translation models
- Text analysis models

## File Organization

```
models/
├── README.md                 # This file
├── ocr/                      # OCR-related models
│   ├── tamil.traineddata     # Tamil OCR model
│   └── preprocessing/        # Image preprocessing models
├── tts/                      # Text-to-Speech models
│   ├── voices/               # Voice models
│   └── audio/                # Audio processing models
├── stt/                      # Speech-to-Text models
│   ├── recognition/          # Speech recognition models
│   └── preprocessing/        # Audio preprocessing models
└── ai/                       # General AI models
    ├── translation/          # Translation models
    └── code/                 # Code-related AI models
```

## Model File Naming Conventions

- Use descriptive names with version numbers
- Include language codes (e.g., `ta-IN` for Tamil-India)
- Use standard extensions (`.model`, `.bin`, `.pkl`, etc.)

## Download Sources

1. **Tesseract OCR**: https://github.com/tesseract-ocr/tessdata
2. **Mozilla TTS**: https://github.com/mozilla/TTS
3. **OpenAI Whisper**: https://github.com/openai/whisper
4. **Hugging Face Models**: https://huggingface.co/models

## Integration Notes

- Ensure models are compatible with your JavaScript/WebAssembly setup
- Consider using CDN links for large models to reduce download size
- Implement lazy loading for better performance
- Add model verification checksums for security