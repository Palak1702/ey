import React from 'react'

const CarSelector = ({ selectedCar, setSelectedCar }) => {
  const cars = [
    'Tesla Model 3',
    'BMW i8',
    'Toyota Corolla',
    'Hyundai Ioniq 5',
    'Honda Civic',
    'Porsche 911 Turbo S'
  ]
  return (
    <div className="p-4 bg-[#071018] border border-neon rounded-lg">
      <h2 className="text-neon font-bold mb-2">Select Your Vehicle</h2>
      <select className="w-full p-2 rounded bg-black text-white border border-gray-800" value={selectedCar} onChange={(e) => setSelectedCar(e.target.value)}>
        <option value="">-- Choose a car --</option>
        {cars.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  )
}

export default CarSelector
