import React from 'react';
import { Hotel, Star, MapPin, Search, Users } from 'lucide-react';
import Footer from '../../Components/Footer/Footer';

const Hotels = () => {
  const hotels = [
    { id: 1, name: 'Grand Palace Hotel', location: 'Jaipur', price: '₹5,500/night', rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'Ocean View Resort', location: 'Goa', price: '₹8,200/night', rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=400' },
    { id: 3, name: 'Mountain Retreat', location: 'Manali', price: '₹3,800/night', rating: 4.5, reviews: 156, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className='flex flex-col items-center justify-start min-h-screen py-8 bg-[#FAFAFA] px-4 pt-[100px]'>
      <div className='w-full max-w-6xl'>
        <div className='mb-12'>
          <h1 className='text-4xl font-bold mb-4'>Luxury Stays</h1>
          <p className='text-gray-600 text-lg'>Experience comfort and elegance in top-rated hotels</p>
        </div>

        {/* Search Bar */}
        <div className='bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-10 flex flex-wrap gap-4 items-end'>
          <div className='flex-[2] min-w-[250px]'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Where are you going?</label>
            <div className='relative'>
              <MapPin className='absolute left-3 top-3 text-[#6B8E23]' size={20} />
              <input type='text' placeholder='Search Destination' className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B8E23]' />
            </div>
          </div>
          <div className='flex-1 min-w-[150px]'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Guests</label>
            <div className='relative'>
              <Users className='absolute left-3 top-3 text-[#6B8E23]' size={20} />
              <input type='number' min='1' placeholder='Guests' className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B8E23]' />
            </div>
          </div>
          <button className='bg-[#6B8E23] text-white px-8 py-2 rounded-lg font-bold hover:bg-[#5a7a1c] transition flex items-center gap-2'>
            <Search size={20} /> Search Hotels
          </button>
        </div>

        {/* Hotel Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
          {hotels.map((hotel) => (
            <div key={hotel.id} className='bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition flex flex-col'>
              <div className='h-48 overflow-hidden'>
                <img src={hotel.image} alt={hotel.name} className='w-full h-full object-cover hover:scale-110 transition duration-500' />
              </div>
              <div className='p-6 flex-1 flex flex-col'>
                <div className='flex justify-between items-start mb-2'>
                  <h3 className='text-xl font-bold'>{hotel.name}</h3>
                  <div className='flex items-center gap-1 bg-green-50 px-2 py-1 rounded text-[#6B8E23] text-sm font-bold'>
                    <Star size={16} fill='#6B8E23' /> {hotel.rating}
                  </div>
                </div>
                <div className='flex items-center gap-1 text-gray-500 mb-4'>
                  <MapPin size={16} /> <span className='text-sm'>{hotel.location}</span>
                </div>
                <div className='mt-auto flex justify-between items-center pt-4 border-t border-gray-100'>
                  <div>
                    <p className='text-lg font-bold text-[#6B8E23]'>{hotel.price}</p>
                    <p className='text-xs text-gray-400'>{hotel.reviews} reviews</p>
                  </div>
                  <button className='bg-[#6B8E23] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#5a7a1c] transition'>
                    View Rooms
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Hotels;
