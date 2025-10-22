"use client"
import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { Calendar, Clock, User, Mail, CheckCircle2, Utensils } from 'lucide-react';  
import { format, addDays } from 'date-fns';  


// Componente del formulario de reserva
const ReservationForm = () => {  
  const [formData, setFormData] = useState({  
    nombre: '',  
    email: '',  
    fecha: addDays(new Date(), 1),  
    hora: '19:00',  
    personas: 2,  
  });  

  // estado para manejar la confirmación de la reserva
  const [submitted, setSubmitted] = useState(false);
  const [reservaId, setReservaId] = useState<number | null>(null);


  //  Maneja los cambios en los campos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {  
    const { name, value } = e.target;  
    setFormData(prev => ({ ...prev, [name]: value }));  
  };  

  // Maneja el envío del formulario
  const handleSubmit = async (e: { preventDefault: () => void; }) => {  
    e.preventDefault();  

    // Validar datos antes de enviar
    if (formData.nombre && formData.email && formData.personas >= 1 && formData.personas <= 10) {  
      setSubmitted(true);  

    try {
      const response = await fetch('http://localhost:8000/reserva', {
       method: 'POST',
       headers: {
       'Content-Type': 'application/json',
        },
       body: JSON.stringify({ ...formData,fecha: format(formData.fecha, 'yyyy-MM-dd'), // 👈 formato correcto
         }),
       });

       if (!response.ok) {
         const errorData = await response.json();
         console.error('Error del backend:', errorData);
         throw new Error('no se pudo completar la reserva');
       }

    // 👇 Aquí sí guardamos el ID en éxito
      const data = await response.json();
      setReservaId(data.id);
      console.log("ID de la reserva:", data.id);

      setSubmitted(true);

      
    } catch (error) {
      console.error('Error al completar la reserva:', error);
      // Manejar el error, mostrar mensaje al usuario, etc.
      setSubmitted(false); // Permitir reintento de reserva
      
    }   
    }  
  };  
 
// llamado de api para descargar el ticket
 const handleDownload = async () => {
  if (!reservaId || typeof reservaId !== 'number') {
    console.error('ID de reserva no válido');
    return;
  }

  try {
    const response = await fetch(`http://localhost:8000/ticket/${reservaId}`);
    if (!response.ok) {
      throw new Error('Error al descargar el ticket');
    }
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ticket_${reservaId}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error al descargar el ticket:', error);
    alert('No se pudo descargar el ticket');
  }
};

// llamado de api para elimar la reserva
  const handleCancel = async () => {
    try {
      
      const response = await fetch(`http://localhost:8000/reserva/${reservaId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const data = await response.json();
        alert(`Error al cancelar la reserva: ${data.message}`);
        throw new Error('Error al cancelar la reserva');
        
      }

      
      const data = await response.json();
      alert(data.message || 'Reserva cancelada con éxito');
           
    } catch (error) {
      console.error("Error al eliminar la reserva:", error);
      alert("Hubo un problema al conectar con el servidor");
      
    }
  };

      


// Opciones de hora disponibles
  const timeOptions = ['18:00', '19:00', '20:00', '21:00', '22:00'];  

  if (submitted) {  
    return (  
      <motion.div  
        className="bg-white rounded-3xl p-12 text-center shadow-2xl max-w-md mx-auto"  
        initial={{ opacity: 0, scale: 0.9 }}  
        animate={{ opacity: 1, scale: 1 }}  
        transition={{ duration: 0.5 }}  
      >  
        <CheckCircle2 className="w-24 h-24 text-green-500 mx-auto mb-6" />  
        <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Reserva Confirmada!</h2>  
        <p className="text-gray-600">Tu mesa está lista para el {format(formData.fecha, 'dd/MM/yyyy')} a las {formData.hora}. ¡Nos vemos!</p>  
       <motion.button
        onClick={() => handleDownload()} // Ya no necesitas pasar el reservaId como parámetro
        className="mt-6 bg-linear-to-r from-amber-500 to-orange-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
      Descargar Ticket
       <CheckCircle2 className="w-5 h-5" />
       </motion.button>

        <motion.button  
          className="mt-4 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-300 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCancel}
        >
          Cancelar Reserva
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </motion.button>
      </motion.div>  
    );  
  }  



  return (  
    <><motion.form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-8 shadow-xl max-w-md mx-auto space-y-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}

    >
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2 items-center gap-2">
          <User className="w-4 h-4" /> Nombre Completo
        </label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          placeholder="Tu nombre aquí" />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2 items-center gap-2">
          <Mail className="w-4 h-4" /> Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          placeholder="tu@email.com" />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2 items-center gap-2">
          <Calendar className="w-4 h-4" /> Fecha
        </label>
        <input
          type="date"
          name="fecha"
          value={format(formData.fecha, 'yyyy-MM-dd')}
          onChange={handleChange}
          required
          min={format(addDays(new Date(), 1), 'yyyy-MM-dd')}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 items-center gap-2">
            <Clock className="w-4 h-4" /> Hora
          </label>
          <select
            name="hora"
            value={formData.hora}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            {timeOptions.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 items-center gap-2">
            <User className="w-4 h-4" /> Personas
          </label>
          <select
            name="personas"
            value={formData.personas}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
      </div>

      <motion.button
        type="submit"
        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Reservar Mesa
        <Utensils className="w-5 h-5" />
      </motion.button>
    </motion.form>
    
      
      </>
  );  
};  

export default ReservationForm;