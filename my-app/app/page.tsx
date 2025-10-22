import React from 'react';  
import RestaurantHeader from './components/RestaurantHeader';
import ReservationForm from './components/ReservationForm';
import DecoracionComida from './components/decoracioncomida';       

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <RestaurantHeader />
      <main className="">  
        <div className="max-w-4xl mx-auto mt-12">  
          <ReservationForm />  
        </div>  

        <div className="w-full h-auto px-4 mt-16 color-container p-3">
            <h2 className='text-center text-white text-4xl font-bold tracking-wide my-4'>Restaurante comida</h2>
          <DecoracionComida />
        </div>
      </main>  
    </div>  
  );  
}
