import React from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface ControlPanelProps {
  length: number;
  width: number;
  onLengthChange: (value: number) => void;
  onWidthChange: (value: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  length,
  width,
  onLengthChange,
  onWidthChange
}) => {
  const area = length * width;

  return (
    <Card className="absolute top-6 left-6 p-6 bg-control-panel border-control-panel-border backdrop-blur-sm z-10 min-w-[300px]">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">3D Block Canvas</h2>
          <p className="text-label-text text-sm">Visualize rectangular area calculations</p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label htmlFor="length-slider" className="text-label-text">
                Length (a)
              </Label>
              <span className="text-primary font-semibold text-lg">{length}</span>
            </div>
            <Slider
              id="length-slider"
              min={1}
              max={10}
              step={1}
              value={[length]}
              onValueChange={(value) => onLengthChange(value[0])}
              className="w-full"
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label htmlFor="width-slider" className="text-label-text">
                Width (b)
              </Label>
              <span className="text-primary font-semibold text-lg">{width}</span>
            </div>
            <Slider
              id="width-slider"
              min={1}
              max={10}
              step={1}
              value={[width]}
              onValueChange={(value) => onWidthChange(value[0])}
              className="w-full"
            />
          </div>
        </div>
        
        <div className="pt-4 border-t border-control-panel-border">
          <div className="text-center">
            <p className="text-label-text text-sm mb-2">Area Calculation</p>
            <div className="bg-muted/20 rounded-lg p-3">
              <p className="text-lg font-bold text-accent">
                Area = {length} × {width} = {area}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Each block represents 1 unit²
              </p>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• Numbers on blocks: Sequential (1 to {area})</p>
          <p>• Length labels: Left to right (1 to {length})</p>
          <p>• Width labels: Top to bottom (1 to {width})</p>
        </div>
      </div>
    </Card>
  );
};

export default ControlPanel;