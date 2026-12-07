import os
from sqlalchemy import create_engine

db_name = os.getenv("POSTGRES_DB")
db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")

# Utwórz silnik raz globalnie
db_connection = create_engine(f'postgresql://{db_user}:{db_password}@postgis:5432/{db_name}')
