import React, { useState } from 'react';
import BlockCanvas from '@/components/BlockCanvas';
import ControlPanel from '@/components/ControlPanel';

const Index = () => {
  const [length, setLength] = useState(3);
  const [width, setWidth] = useState(3);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-canvas-bg">
      <ControlPanel
        length={length}
        width={width}
        onLengthChange={setLength}
        onWidthChange={setWidth}
      />
      
      <BlockCanvas length={length} width={width} />
      
      {/* Instructions overlay */}
      <div className="absolute bottom-6 right-6 bg-control-panel/90 backdrop-blur-sm rounded-lg p-4 border border-control-panel-border max-w-xs">
        <h3 className="text-sm font-semibold text-label-text mb-2">Controls</h3>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Drag to rotate view</li>
          <li>• Scroll to zoom</li>
          <li>• Use sliders to change dimensions</li>
          <li>• Each block shows its sequential number</li>
        </ul>
      </div>
    </div>
  );
};

export default Index;
