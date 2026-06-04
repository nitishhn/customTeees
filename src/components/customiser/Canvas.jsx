


import React, { useEffect, useRef } from 'react';
import * as fabric from 'fabric';

const CustomizerCanvas = ({ canvas, setCanvas }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Initialize the Fabric Canvas to fit nicely within the shirt's front printable chest boundaries
    const initCanvas = new fabric.Canvas(canvasRef.current, {
      width: 660,  // Proportional printable width
      height: 740, // Proportional printable height
      backgroundColor: 'transparent',
    });

    setCanvas(initCanvas);

    // Cleanup on component unmount
    return () => {
      initCanvas.dispose();
    };
  }, [setCanvas]);

  return (
    <div className="relative border border-dashed border-gray-400/40 rounded-lg bg-transparent">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default CustomizerCanvas;