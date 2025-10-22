from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker


URL_DB = "postgresql://postgres:1042@localhost:5432/basededatos2"

try:
    engine = create_engine(URL_DB, echo=True)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base = declarative_base()
    print("Conexion exitosa")
except Exception as e:
    print("Error de conexion", e)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()