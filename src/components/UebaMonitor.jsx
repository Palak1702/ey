import React from 'react'

export default function UebaMonitor(){
  const logs = [
    '[UEBA] Monitoring agent interactions...',
    '[INFO] Master Agent orchestration normal.',
    '[ALERT] Scheduling Agent attempted unauthorized telematics read - Blocked.'
  ]
  return (
    <div className="mt-4 p-3 bg-[#071018] rounded border border-neon">
      <h4 className="text-neon font-semibold mb-2">UEBA Monitor</h4>
      <ul className="text-sm text-gray-300 space-y-1">
        {logs.map((l,i)=><li key={i}>{l}</li>)}
      </ul>
    </div>
  )
}
