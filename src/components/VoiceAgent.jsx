import React, { useState } from 'react'

const VoiceAgent = ({ selectedCar, onSchedule }) => {
  const [message, setMessage] = useState('Press Start to interact with the Voice Agent.')
  const issues = {
    'Tesla Model 3': 'low tire pressure detected.',
    'BMW i8': 'battery performance degradation noticed.',
    'Toyota Corolla': 'engine oil level slightly low.',
    'Hyundai Ioniq 5': 'brake pad wear at 70%.',
    'Honda Civic': 'coolant temperature rising above normal.'
  }

  const speak = (text) => {
    const synth = window.speechSynthesis
    const utter = new SpeechSynthesisUtterance(text)
    utter.onstart = () => setMessage('Speaking...')
    utter.onend = () => setMessage('Awaiting response...')
    synth.speak(utter)
  }

  const listenOnce = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if(!SpeechRecognition){
      alert('Speech Recognition not supported in this browser.')
      return
    }
    const recog = new SpeechRecognition()
    recog.lang = 'en-US'
    recog.start()
    setMessage('Listening...')
    recog.onresult = (e) => {
      const t = e.results[0][0].transcript.toLowerCase()
      setMessage('You said: ' + t)
      if(t.includes('yes')){
        speak('Okay, scheduling the appointment now.')
        onSchedule && onSchedule()
      } else if(t.includes('no')) {
        speak('Alright, I will remind you later.')
      } else {
        speak('I did not catch that. Please say yes or no.')
      }
    }
    recog.onerror = () => setMessage('Error during recognition.')
  }

  const handleStart = () => {
    if(!selectedCar){
      setMessage('Please select a car first.')
      speak('Please select a car first.')
      return
    }
    const issue = issues[selectedCar] || 'a system check recommends routine maintenance.'
    const text = `Hello! I have detected ${issue} Would you like me to schedule a service? Say yes or no.`
    speak(text)
    // wait a bit then listen
    setTimeout(() => listenOnce(), 3500)
  }

  return (
    <div className="mt-4 p-4 bg-[#071018] border border-neon rounded-lg">
      <h3 className="text-neon font-semibold mb-2">Voice Agent</h3>
      <p className="text-sm text-gray-300 mb-3">{message}</p>
      <button onClick={handleStart} className="px-4 py-2 bg-neon text-black rounded font-bold">Start Voice Interaction</button>
    </div>
  )
}

export default VoiceAgent
