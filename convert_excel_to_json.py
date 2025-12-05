import json
import pandas as pd
from collections import defaultdict

# Read the Excel file
df = pd.read_excel('data/tamil_dataset_full_1000_rows.xlsx', sheet_name='Tamil Dataset Detailed')

# Clean up the data and convert to JSON format
phrases = []
seen_ids = set()

for _, row in df.iterrows():
    # Skip if id is missing or already seen (duplicates)
    if pd.isna(row['id']) or row['id'] in seen_ids:
        continue
    
    seen_ids.add(row['id'])
    
    phrase = {
        "id": str(row['id']),
        "category": str(row['category']) if pd.notna(row['category']) else "",
        "english": str(row['english']) if pd.notna(row['english']) else "",
        "tamil": str(row['tamil']) if pd.notna(row['tamil']) else "",
        "transliteration": str(row['transliteration']) if pd.notna(row['transliteration']) else "",
        "pronunciation_hint": str(row['pron_hint']) if pd.notna(row['pron_hint']) else "",
        "meaning": {
            "en": str(row['meaning_en']) if pd.notna(row['meaning_en']) else "",
            "hi": str(row['meaning_hi']) if pd.notna(row['meaning_hi']) else "",
            "mr": str(row['meaning_mr']) if pd.notna(row['meaning_mr']) else ""
        },
        "example": {
            "en": str(row['example_sentence_en']) if pd.notna(row['example_sentence_en']) else "",
            "ta": str(row['example_sentence_ta']) if pd.notna(row['example_sentence_ta']) else ""
        }
    }
    phrases.append(phrase)

# Create the main dataset structure
dataset = {
    "metadata": {
        "version": "1.0",
        "total_phrases": len(phrases),
        "categories": list(set(p['category'] for p in phrases)),
        "last_updated": "2025-11-30"
    },
    "phrases": phrases
}

# Also create a category-wise split
categories = defaultdict(list)
for phrase in phrases:
    categories[phrase['category']].append(phrase)

category_dataset = {
    "metadata": {
        "version": "1.0",
        "total_phrases": len(phrases),
        "categories": list(categories.keys()),
        "last_updated": "2025-11-30"
    },
    "categories": {cat: {"count": len(items), "phrases": items} for cat, items in categories.items()}
}

# Write the main JSON file
with open('data/tamil_phrases.json', 'w', encoding='utf-8') as f:
    json.dump(dataset, f, ensure_ascii=False, indent=2)

# Write the category-wise JSON file
with open('data/tamil_phrases_by_category.json', 'w', encoding='utf-8') as f:
    json.dump(category_dataset, f, ensure_ascii=False, indent=2)

print("Conversion complete!")
print(f"Total unique phrases: {len(phrases)}")
print(f"Categories found: {len(categories)}")
print(f"Categories: {', '.join(categories.keys())}")
print("\nFiles created:")
print("   - data/tamil_phrases.json (flat structure)")
print("   - data/tamil_phrases_by_category.json (category-wise)")