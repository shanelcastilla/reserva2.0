"use client";
import React from 'react';  
import { motion } from 'framer-motion';  
import { Utensils, MapPin } from 'lucide-react';  

const RestaurantHeader = () => {  
  return (  
    <motion.div  
      className="relative bg-cover bg-center text-white py-20 px-4"
      style={{
        backgroundImage: "url('/img/imageHeader.jpg')", // Add your image path here
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      initial={{ opacity: 0, y: -50 }}  
      animate={{ opacity: 1, y: 0 }}  
      transition={{ duration: 0.8 }}  
    >  
      {/* Add an overlay to ensure text remains readable */}
      <div className="absolute inset-0 bg-black/40" /> {/* This creates a dark overlay */}
      <div className="relative max-w-4xl mx-auto text-center">  {/* Added relative to appear above overlay */}
        <motion.div  
          className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6"  
          whileHover={{ scale: 1.05 }}  
        >  
          <Utensils className="w-6 h-6" />  
          <span className="font-bold text-lg">ReserveDine - Tu Mesa Espera</span>  
        </motion.div>  
        <motion.h1  
          className="text-5xl md:text-6xl font-bold mb-4"  
          initial={{ opacity: 0 }}  
          animate={{ opacity: 1 }}  
          transition={{ delay: 0.3, duration: 0.6 }}  
        >  
          Reserva Tu Experiencia  
        </motion.h1>  
        <motion.p  
          className="text-xl md:text-2xl opacity-90 mb-8"  
          initial={{ opacity: 0 }}  
          animate={{ opacity: 1 }}  
          transition={{ delay: 0.5 }}  
        >  
          Deliciosos momentos, sin esperas eternas. ¡Elige tu hora perfecta!  
        </motion.p>  
        <motion.div  
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ delay: 0.7 }}  
        >  
          <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2">  
            <MapPin className="w-5 h-5" />  
            <span>Centro de la Ciudad</span>  
          </div>  
          <div className="bg-white/20 rounded-lg px-4 py-2">  
            Abierto hasta medianoche  
          </div>  
        </motion.div>  
      </div>  
    </motion.div>  
  );  
};  

export default RestaurantHeader;