import React, { useEffect, useState } from 'react'

export default function SearchBar({ onSearch }) {
    const [city , setCity] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        if(city.trim()) onSearch(city);
    };

  return (
    <form  onSubmit={handleSubmit} className='flex gap-2 w-full max-w-md mx-auto text-white mb-8'>
        <input 
        type="text" 
        placeholder='Recherche une ville....'
        className='flex-1 px-4 py-2 rounded-xl border border-gray-300 shadow'
        value={city}
        onChange={(e) => setCity(e.target.value)}
        />
        <button className='px-4 py-2 rounded-xl bg-blue-600 text-white'>
            Chercher
        </button>

    </form>
  )
}

