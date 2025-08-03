import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

interface BlockProps {
  position: [number, number, number];
  number: number;
  color: string;
}

const Block: React.FC<BlockProps> = ({ position, number, color }) => {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.8}
        />
      </mesh>
      
      {/* Number on the front face */}
      <Html
        center
        transform
        occlude
        position={[0, 0, 0.46]}
        style={{
          color: '#ffffff',
          fontSize: '24px',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
          userSelect: 'none',
          pointerEvents: 'none'
        }}
      >
        {number}
      </Html>
    </group>
  );
};

interface LabelProps {
  text: string;
  position: [number, number, number];
}

const Label: React.FC<LabelProps> = ({ text, position }) => {
  return (
    <Html
      center
      position={position}
      style={{
        color: '#60a5fa',
        fontSize: '18px',
        fontWeight: 'bold',
        textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
        userSelect: 'none',
        pointerEvents: 'none'
      }}
    >
      {text}
    </Html>
  );
};

interface BlockCanvasProps {
  length: number;
  width: number;
}

// Generate random vibrant colors
const generateRandomColor = () => {
  const hue = Math.random() * 360;
  const saturation = 70 + Math.random() * 30; // 70-100%
  const lightness = 50 + Math.random() * 20; // 50-70%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

const BlockCanvas: React.FC<BlockCanvasProps> = ({ length, width }) => {
  const { blocks, lengthLabels, widthLabels } = useMemo(() => {
    const blocks = [];
    const lengthLabels = [];
    const widthLabels = [];
    
    let blockNumber = 1;
    
    // Create blocks with random colors
    for (let i = 0; i < width; i++) {
      for (let j = 0; j < length; j++) {
        const color = generateRandomColor();
        blocks.push({
          position: [j - (length - 1) / 2, (width - 1) / 2 - i, 0] as [number, number, number],
          number: blockNumber++,
          color
        });
      }
    }
    
    // Create length labels (1 to length) at the bottom
    for (let j = 0; j < length; j++) {
      lengthLabels.push({
        text: (j + 1).toString(),
        position: [j - (length - 1) / 2, -(width + 1) / 2, 0] as [number, number, number]
      });
    }
    
    // Create width labels (1 to width) on the left side
    for (let i = 0; i < width; i++) {
      widthLabels.push({
        text: (i + 1).toString(),
        position: [-(length + 1) / 2, (width - 1) / 2 - i, 0] as [number, number, number]
      });
    }
    
    return { blocks, lengthLabels, widthLabels };
  }, [length, width]);

  return (
    <div className="w-full h-full bg-canvas-bg">
      <Canvas
        camera={{ 
          position: [8, 8, 8], 
          fov: 50 
        }}
        style={{ background: 'hsl(var(--canvas-bg))' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight 
          position={[-10, -10, -5]} 
          intensity={0.5} 
          color="#60a5fa"
        />
        
        {/* Render blocks */}
        {blocks.map((block, index) => (
          <Block
            key={index}
            position={block.position}
            number={block.number}
            color={block.color}
          />
        ))}
        
        {/* Render length labels */}
        {lengthLabels.map((label, index) => (
          <Label
            key={`length-${index}`}
            text={label.text}
            position={label.position}
          />
        ))}
        
        {/* Render width labels */}
        {widthLabels.map((label, index) => (
          <Label
            key={`width-${index}`}
            text={label.text}
            position={label.position}
          />
        ))}
        
        {/* Grid helper */}
        <gridHelper 
          args={[20, 20, '#333333', '#333333']} 
          position={[0, -(width + 2) / 2, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          minDistance={5}
          maxDistance={20}
        />
      </Canvas>
    </div>
  );
};

export default BlockCanvas;