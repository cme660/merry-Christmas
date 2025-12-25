
import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Loader } from '@react-three/drei';
import { ChristmasTree } from './components/ChristmasTree';
import { Effects } from './components/Effects';
import { Overlay } from './components/Overlay';
import { TreeState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<TreeState>(TreeState.FORMED);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const toggleState = () => {
    setState(prev => prev === TreeState.FORMED ? TreeState.CHAOS : TreeState.FORMED);
  };

  const handleUpload = (urls: string[]) => {
    // Increased limit to 24 to allow a more "crowded" luxury feel while maintaining performance
    setUploadedImages(prev => [...prev, ...urls].slice(-24)); 
  };

  const handleDelete = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 5, 25], fov: 45 }}
        gl={{ antialias: false, stencil: false, depth: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#010c08']} />
        
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFD700" />
          <spotLight 
            position={[0, 20, 0]} 
            angle={0.5} 
            penumbra={1} 
            intensity={2} 
            color="#FFD700" 
            castShadow 
          />
          
          <ChristmasTree state={state} uploadedImages={uploadedImages} />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Environment preset="night" />
          
          <Effects />
        </Suspense>

        <OrbitControls 
          enableDamping 
          dampingFactor={0.05} 
          minDistance={5} 
          maxDistance={50}
          autoRotate={state === TreeState.FORMED}
          autoRotateSpeed={0.5}
        />
      </Canvas>

      <Overlay 
        state={state} 
        onToggle={toggleState} 
        onUpload={handleUpload} 
        onDelete={handleDelete}
        images={uploadedImages}
      />
      <Loader />
    </div>
  );
};

export default App;
