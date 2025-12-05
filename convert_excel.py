#!/usr/bin/env python3
import pandas as pd
import json
import os

def analyze_excel_file():
    try:
        excel_path = 'data/tamil_dataset_full_1000_rows.xlsx'
        
        print(f"Reading Excel file: {excel_path}")
        print(f"File exists: {os.path.exists(excel_path)}")
        
        # Read the Excel file
        df = pd.read_excel(excel_path)
        
        print(f"\nTotal rows: {len(df)}")
        print(f"Columns: {list(df.columns)}")
        
        # Check if required columns exist
        required_cols = ['id', 'category', 'english', 'tamil', 'transliteration', 'pron_hint', 'meaning_en', 'meaning_hi', 'meaning_mr']
        missing_cols = [col for col in required_cols if col not in df.columns]
        if missing_cols:
            print(f"Missing required columns: {missing_cols}")
        else:
            print("All required columns present!")
        
        print("\nFirst 3 rows:")
        for i, (idx, row) in enumerate(df.head(3).iterrows()):
            print(f"\nRow {i+1}:")
            for col in df.columns:
                print(f"  {col}: {row[col]}")
        
        return df
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
        return None

if __name__ == "__main__":
    df = analyze_excel_file()