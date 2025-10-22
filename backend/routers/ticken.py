from fastapi.responses import FileResponse
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.db import get_db
from Schemas.schema import Reservas_schema

router = APIRouter() 

@router.get("/ticket/{reserva_id}")
async def generar_ticket(reserva_id: int, db: Session = Depends(get_db)):
    reserva = db.query(Reservas_schema).filter(Reservas_schema.id == reserva_id).first()
    if not reserva:
        return {"error": "Reserva no encontrada"}

    # Archivo temporal
    file_name = f"ticket_{reserva.id}.pdf"

    # Tamaño tipo recibo (ancho reducido)
    width, height = 300, 500
    c = canvas.Canvas(file_name, pagesize=(width, height))

    # Encabezado
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(width / 2, height - 40, "***** RECIBO DE RESERVA *****")

    # Línea separadora
    c.line(20, height - 50, width - 20, height - 50)

    # Información del ticket
    c.setFont("Helvetica", 11)
    y = height - 80
    for label, value in [
        ("Ticket N°", reserva.id),
        ("Cliente", reserva.nombre),
        ("Email", reserva.email),
        ("Fecha", str(reserva.fecha)),
        ("Hora", str(reserva.hora)),
        ("Personas", str(reserva.personas))
    ]:
        c.drawString(30, y, f"{label}: {value}")
        y -= 20

    # Línea separadora
    c.line(20, y - 10, width - 20, y - 10)

    # Mensaje final
    c.setFont("Helvetica-Oblique", 10)
    c.drawCentredString(width / 2, 40, "Gracias por su reserva")
    c.drawCentredString(width / 2, 25, "www.misitio.com")

    c.save()

    return FileResponse(path=file_name, filename=file_name, media_type="application/pdf")
