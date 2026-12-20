import csv
import psycopg2
from dotenv import load_dotenv
import os

load_dotenv('backend/.env')

conn = psycopg2.connect(
    host=os.getenv('DB_HOST'),
    database=os.getenv('DB_NAME'),
    user=os.getenv('DB_USER'),
    password=os.getenv('DB_PASSWORD'),
    port=os.getenv('DB_PORT'),
)

cursor = conn.cursor()
cursor.execute('SELECT id, title, description, status, created_at FROM tasks ORDER BY id')
rows = cursor.fetchall()

with open('tasks_export.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(['ID', 'Название', 'Описание', 'Статус', 'Создана'])
    writer.writerows(rows)

print(f'Экспортировано задач: {len(rows)}')
cursor.close()
conn.close()