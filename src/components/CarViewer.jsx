import React, { Suspense, useMemo, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, useGLTF } from '@react-three/drei'

function CarModel({ url }){
  console.log('Loading GLB model:', url)
  
  try {
    const gltf = useGLTF(url, true)
    console.log('GLB loaded successfully:', gltf)
    console.log('GLB scene:', gltf.scene)
    console.log('GLB scene children:', gltf.scene?.children)
    
    if (gltf && gltf.scene) {
      console.log('Rendering GLB model')
      return <primitive object={gltf.scene} scale={0.8} position={[0,0,0]} />
    } else {
      console.error('GLB scene is null or undefined')
      return <FallbackBox />
    }
  } catch (error) {
    console.error('Error loading GLB:', error)
    console.error('Error details:', error.message)
    return <FallbackBox />
  }
}

function FallbackBox(){
  return (
    <group>
      {/* Car body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.8, 4]} />
        <meshStandardMaterial color={'#00FFFF'} />
      </mesh>
      {/* Car roof */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.6, 0.6, 2.5]} />
        <meshStandardMaterial color={'#0088FF'} />
      </mesh>
      {/* Wheels */}
      <mesh position={[-1.2, -0.4, 1.2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} rotation={[0, 0, Math.PI/2]} />
        <meshStandardMaterial color={'#333333'} />
      </mesh>
      <mesh position={[1.2, -0.4, 1.2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} rotation={[0, 0, Math.PI/2]} />
        <meshStandardMaterial color={'#333333'} />
      </mesh>
      <mesh position={[-1.2, -0.4, -1.2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} rotation={[0, 0, Math.PI/2]} />
        <meshStandardMaterial color={'#333333'} />
      </mesh>
      <mesh position={[1.2, -0.4, -1.2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} rotation={[0, 0, Math.PI/2]} />
        <meshStandardMaterial color={'#333333'} />
      </mesh>
    </group>
  )
}

function LoadingSpinner(){
  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
        <div className="text-gray-400">Loading 3D Model...</div>
        <div className="text-xs text-gray-500 mt-2">This may take a few seconds...</div>
      </div>
    </div>
  )
}

function TestGLBLoader({ url }){
  console.log('TestGLBLoader - URL:', url)
  
  try {
    const gltf = useGLTF(url, true)
    console.log('TestGLBLoader - GLB loaded:', gltf)
    
    if (gltf && gltf.scene) {
      console.log('TestGLBLoader - Scene found, rendering')
      return <primitive object={gltf.scene} scale={0.8} position={[0,0,0]} />
    } else {
      console.log('TestGLBLoader - No scene found')
      return <FallbackBox />
    }
  } catch (error) {
    console.log('TestGLBLoader - Error:', error)
    return <FallbackBox />
  }
}

function CarModelPlaceholder({ carName }){
  return (
    <div className="h-full flex flex-col items-center justify-center text-gray-400 p-4">
      <div className="text-6xl mb-4">🚗</div>
      <div className="text-xl font-bold mb-2">{carName}</div>
      <div className="text-sm text-center mb-4">
        3D Model Preview
      </div>
      <div className="bg-gray-800 rounded-lg p-4 max-w-md text-xs">
        <div className="text-yellow-400 font-bold mb-2">📋 Setup Instructions:</div>
        <div className="space-y-1">
          <div>1. Download GLB files from Sketchfab</div>
          <div>2. Place them in /public/models/</div>
          <div>3. Files needed: tesla_model3.glb, bmw_i8.glb, corolla.glb, ioniq5.glb, civic.glb</div>
        </div>
        <div className="mt-3 text-green-400">
          💡 Tip: Search for "free car model" on Sketchfab
        </div>
      </div>
    </div>
  )
}

export default function CarViewer({ selectedCar }){
  const carModels = useMemo(() => ({
    'Tesla Model 3': '/models/tesla_model3.glb',
    'BMW i8': '/models/bmw_i8.glb',
    'Toyota Corolla': '/models/corolla.glb',
    'Hyundai Ioniq 5': '/models/ioniq5.glb',
    'Honda Civic': '/models/civic.glb',
    'Porsche 911 Turbo S': '/models/porsche.glb'
  }), [])

  const modelPath = selectedCar ? carModels[selectedCar] : null
  
  console.log('Selected car:', selectedCar)
  console.log('Model path:', modelPath)

  return (
    <div className="w-full h-[520px] bg-[#05070a] rounded-lg border border-[#082027] p-2">
      {!selectedCar && (
        <div className="h-full flex items-center justify-center text-gray-400">
          Select a car to view its 3D model
        </div>
      )}
      {selectedCar && (
        <div className="h-full">
          <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[10,10,5]} intensity={1.2} />
            <Suspense fallback={<LoadingSpinner />}>
              <TestGLBLoader url={modelPath} />
            </Suspense>
            <OrbitControls 
              enablePan={true} 
              enableZoom={true}
              minDistance={3}
              maxDistance={20}
              target={[0, 0, 0]}
              autoRotate={true}
              autoRotateSpeed={0.5}
            />
            <Environment preset="city" />
          </Canvas>
        </div>
      )}
    </div>
  )
}
