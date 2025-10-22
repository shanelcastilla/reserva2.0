### POST /
Crear una nueva reserva.

Request Body (JSON):
{
  "nombre": "Shianel",
  "email": "shianel@mail.com",
  "fecha": "2025-09-05",
  "hora": "18:00",
  "personas": 4
}

Response (200 OK):
{
  "id": 1,
  "nombre": "Shianel",
  "email": "shianel@mail.com",
  "fecha": "2025-09-05",
  "hora": "18:00",
  "personas": 4
}

### GET/

Mostrar las reservas


[
  {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "fecha": "2025-09-01",
    "hora": "15:00:00"
  },
  {
    "id": 2,
    "nombre": "María",
    "apellido": "Gómez",
    "fecha": "2025-09-02",
    "hora": "18:30:00"
  }
]





