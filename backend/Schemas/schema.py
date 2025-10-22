from sqlalchemy import Column, Integer, String, Date, func
from db.db import Base


class Reservas_schema(Base):
    __tablename__ = "reserva"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, nullable=False)
    email = Column(String, nullable=False)
    fecha = Column(Date, nullable=False)
    hora = Column(String, nullable=False)
    personas = Column(Integer, nullable=False)
    
 


