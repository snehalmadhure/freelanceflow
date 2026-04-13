import os
import glob

def refactor(path_pattern):
    for filepath in glob.glob(path_pattern):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        new_content = content.replace("from app import db", "from extensions import db")
        
        if content != new_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Refactored {filepath}")

if __name__ == "__main__":
    refactor("models/*.py")
    refactor("routes/*.py")
    refactor("seed_sqlite.py")
