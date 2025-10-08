import time
import psycopg2
from psycopg2 import OperationalError

def wait_for_db():
    db_up = False
    while not db_up:
        try:
            conn = psycopg2.connect(
                dbname="videogame_db",
                user="postgres",
                password="postgres",
                host="db",
                port="5432"
            )
            db_up = True
        except OperationalError:
            print("Base de datos no disponible, reintentando en 1 segundo...")
            time.sleep(1)
    print("Base de datos disponible!")

if __name__ == "__main__":
    wait_for_db()
