import React, { useState } from 'react'

export default function ServiceScheduler({ onConfirm }){
  const [slot, setSlot] = useState('Tomorrow 10:30 AM')
  const slots = ['Tomorrow 10:30 AM', 'Tomorrow 3:00 PM', 'Day after 11:00 AM']
  return (
    <div className="p-4 bg-[#071018] border border-neon rounded-lg mt-4">
      <h3 className="text-neon font-semibold mb-2">Service Scheduler (Mock)</h3>
      <select className="w-full p-2 bg-black rounded mb-3" value={slot} onChange={(e)=>setSlot(e.target.value)}>
        {slots.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <button onClick={() => onConfirm && onConfirm(slot)} className="px-3 py-2 bg-neon text-black rounded font-bold">Confirm</button>
    </div>
  )
}
