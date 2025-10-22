from fastapi import FastAPI,Depends
from fastapi.middleware.cors import CORSMiddleware
from db.db import get_db
from sqlalchemy.orm import Session

from pydantic import BaseModel
from datetime import date, datetime, time

# importacion schema
from Schemas.schema import Reservas_schema

# importar rutas
from routers import ticken




app = FastAPI()
app.include_router(ticken.router)


# origin = ["http://localhost:3000",
#           "http://192.168.1.36:3000", # acceso desde tu celular]
#           ]
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # origin,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],   
)


# Modelo Pydantic estructura de datos que se va a recibir
class modelo_reservas(BaseModel):
    id: int
    nombre: str
    email: str
    fecha: date
    hora: str
    personas: int

    class Config:
     from_attributes = True 

class modelo_reserva_usuario(BaseModel):
    nombre: str
    email: str
    fecha: date
    hora: str
    personas: int

# insertar reserva
@app.post("/reserva", response_model= modelo_reservas, status_code=200)
async def insertar_reserva(reserva: modelo_reserva_usuario, db:Session = Depends(get_db)):

    # try:
    #     # convierte "8pm" a objeto time
    #     hora_convertida = datetime.strptime(reserva.hora, "%I%p").time()  
    # except ValueError:
    #     return {"error": "Formato de hora inválido. Usa por ejemplo: 8pm o 10am"}
    nueva_reserva = Reservas_schema(
        nombre=reserva.nombre,
        email=reserva.email,
        fecha=reserva.fecha,
        hora=reserva.hora,
        personas=reserva.personas
    )
    db.add(nueva_reserva)
    db.commit()
    db.refresh(nueva_reserva)
    return nueva_reserva
    
# listar reservas
@app.get("/reservas", response_model=list[modelo_reservas], status_code=200)
async def listar_reservas(db:Session = Depends(get_db)):
    reservas = db.query(Reservas_schema).all()
    return reservas


# eliminar reserva

@app.delete("/reserva/{reserva_id}", status_code=200)
async def eliminar_reserva(reserva_id: int, db:Session = Depends(get_db)):
    reserva = db.query(Reservas_schema).filter(Reservas_schema.id == reserva_id).first()
    if not reserva:
        return {"error": "Reserva no encontrada"}
    db.delete(reserva)
    db.commit()
    return {"message": "Reserva eliminada exitosamente"} 






