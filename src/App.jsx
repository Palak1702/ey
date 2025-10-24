import React, { useState } from 'react'
import CarSelector from './components/CarSelector'
import CarViewer from './components/CarViewer'
import VoiceAgent from './components/VoiceAgent'

export default function App(){
  const [selectedCar, setSelectedCar] = useState('')
  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl text-neon text-center font-bold mb-6">Agentic AI Vehicle Dashboard</h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1">
          <CarSelector selectedCar={selectedCar} setSelectedCar={setSelectedCar} />
          <VoiceAgent selectedCar={selectedCar} onSchedule={() => alert('Scheduling Agent triggered (mock)')} />
        </div>
        <div className="col-span-2">
          <CarViewer selectedCar={selectedCar} />
        </div>
      </div>
    </div>
  )
}
