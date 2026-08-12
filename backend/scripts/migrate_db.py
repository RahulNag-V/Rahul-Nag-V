import sqlite3
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(os.path.dirname(BASE_DIR), "data", "netsentinel.db")

print(f"Migrating database at: {DB_PATH}")

if not os.path.exists(DB_PATH):
    print("Database does not exist yet. Migration skipped.")
    sys.exit(0)

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

try:
    cursor.execute("ALTER TABLE analysis_sessions ADD COLUMN clerk_user_id VARCHAR;")
    print("Added clerk_user_id column to analysis_sessions.")
except sqlite3.OperationalError as e:
    if "duplicate column name" in str(e):
        print("Column clerk_user_id already exists.")
    else:
        print(f"Error: {e}")
        
conn.commit()
conn.close()
