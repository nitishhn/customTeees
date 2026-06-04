// import React, { useState } from 'react';
// import CustomizerCanvas from './Canvas';
// import { IText, FabricImage } from 'fabric'; // Correct v6 imports

// function Customizer() {
//   const [canvas, setCanvas] = useState(null);
//   const [shirtColor, setShirtColor] = useState('#ffffff');

//   // 1. Add Text to Canvas
//   const addText = () => {
//     if (canvas) {
//       const text = new IText('Edit Me', {
//         left: 50,
//         top: 50,
//         fontFamily: 'Arial',
//         fontSize: 24,
//         fill: '#000000',
//       });
//       canvas.add(text);
//       canvas.setActiveObject(text);
//       canvas.renderAll();
//     }
//   };

//   // 2. Handle Logo/Image Upload and Add to Canvas
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file || !canvas) return;

//     const reader = new FileReader();
//     reader.onload = async (event) => {
//       try {
//         // Fabric v6 uses FabricImage.fromURL dynamically
//         const imgElement = new Image();
//         imgElement.src = event.target.result;

//         imgElement.onload = () => {
//           const fabricImg = new FabricImage(imgElement, {
//             left: 50,
//             top: 100,
//           });

//           // Scale down image safely if it's too large for the print area
//           fabricImg.scaleToWidth(120); 

//           canvas.add(fabricImg);
//           canvas.setActiveObject(fabricImg);
//           canvas.renderAll();
//         };
//       } catch (error) {
//         console.error("Error loading image onto canvas:", error);
//       }
//     };
//     reader.readAsDataURL(file);
//   };


// const tshirtUrl = "/tshirt_PNG5435.png";

//   return (
//     <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
//       {/* SIDEBAR CONTROLS */}
//       <div className="w-full md:w-80 bg-white p-6 shadow-xl z-10 flex flex-col gap-6">
//         <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">Design Studio</h2>

//         {/* Color Picker */}
//         <div>
//           <label className="block text-sm font-medium mb-2 text-gray-600">Shirt Color</label>
//           <input 
//             type="color" 
//             value={shirtColor}
//             onChange={(e) => setShirtColor(e.target.value)}
//             className="w-full h-10 rounded cursor-pointer border border-gray-200"
//           />
//         </div>

//         {/* Text Tool */}
//         <div>
//           <label className="block text-sm font-medium mb-2 text-gray-600">Add Typography</label>
//           <button 
//             onClick={addText}
//             className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
//           >
//             Add Text Layer
//           </button>
//         </div>

//         {/* Image Upload Tool */}
//         <div>
//           <label className="block text-sm font-medium mb-2 text-gray-600">Upload Graphics / Logo</label>
//           <label className="w-full flex flex-col items-center px-4 py-3 bg-gray-50 text-blue-600 rounded-lg shadow-sm tracking-wide border border-blue-200 cursor-pointer hover:bg-blue-600 hover:text-white transition-colors duration-200 text-center font-semibold">
//             <span className="text-sm">Choose File</span>
//             <input 
//               type="file" 
//               accept="image/*" 
//               onChange={handleImageUpload} 
//               className="hidden" 
//             />
//           </label>
//         </div>
//       </div>

//       {/* PREVIEW AREA */}
//       <div className="flex-1 flex items-center justify-center p-10">
//         <div className="relative">
//           {/* 
//             FIX: Outer div controls the bounding layout. 
//             The inner div applies the shirt color *only* inside the silhouette using CSS Masking.
//           */}
//           <div 
//             className="relative transition-all duration-500 shadow-2xl rounded-3xl"
//             style={{ 
//               backgroundColor: shirtColor,
//               WebkitMaskImage: `url(${tshirtUrl})`,
//               maskImage: `url(${tshirtUrl})`,
//               WebkitMaskSize: 'contain',
//               maskSize: 'contain',
//               WebkitMaskRepeat: 'no-repeat',
//               maskRepeat: 'no-repeat'
//             }}
//           >
//             {/* The actual T-shirt visible details (shadows/creases) layer */}
//             <img 
//               src={tshirtUrl} 
//               alt="T-shirt Base" 
//               className="w-[450px] mix-blend-multiply pointer-events-none block"
//             />

//             {/* The Canvas Overlay (The Printable Area) */}
//             <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20">
//               <CustomizerCanvas canvas={canvas} setCanvas={setCanvas} />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Customizer;






// import React, { useState, useRef } from 'react';
// import CustomizerCanvas from './Canvas';
// import { IText, FabricImage } from 'fabric';
// import html2canvas from 'html2canvas';


// function Customizer() {
//   const [canvas, setCanvas] = useState(null);
//   const [shirtColor, setShirtColor] = useState('#ffffff');
//   const previewAreaRef = useRef(null);
//   const [textColor, setTextColor] = useState('#000000');




//   // 1. Add Text to Canvas
//   const addText = () => {
//     if (canvas) {
//       const text = new IText('Edit Me', {
//         left: 50,
//         top: 50,
//         fontFamily: 'Arial',
//         fontSize: 24,
//         fill: textColor,

//         editable: true,
//         cornerStyle: 'circle',
//         cornerColor: '#2563eb',
//         borderColor: '#2563eb',
//         transparentCorners: false,
//       });

//       canvas.add(text);
//       canvas.setActiveObject(text);
//       canvas.renderAll();
//     }
//   };

//   // 2. Handle Logo/Image Upload and Add to Canvas
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file || !canvas) return;

//     const reader = new FileReader();
//     reader.onload = async (event) => {
//       try {
//         const imgElement = new Image();
//         imgElement.src = event.target.result;



//         imgElement.onload = () => {
//           const fabricImg = new FabricImage(imgElement, {
//             left: 50,
//             top: 100,

//           });

//           fabricImg.scaleToWidth(120);
//           canvas.add(fabricImg);
//           canvas.setActiveObject(fabricImg);
//           canvas.renderAll();
//         };
//       } catch (error) {
//         console.error("Error loading image onto canvas:", error);
//       }
//     };
//     reader.readAsDataURL(file);
//   };

//   // const exportDesign = () => {
//   //   if (!canvas) return;

//   //   // 1. Deselect active objects so the blue bounding box controls don't export
//   //   canvas.discardActiveObject();
//   //   canvas.renderAll();

//   //   const tShirtImage = new Image();
//   //   tShirtImage.crossOrigin = "anonymous"; // Prevents CORS taint security errors
//   //   tShirtImage.src = tshirtUrl;

//   //   tShirtImage.onload = () => {
//   //     // 2. Create a hidden background canvas matching the true dimensions of your image template
//   //     const exportCanvas = document.createElement('canvas');
//   //     exportCanvas.width = tShirtImage.naturalWidth || 450;
//   //     exportCanvas.height = tShirtImage.naturalHeight || 500;
//   //     const ctx = exportCanvas.getContext('2d');

//   //     // 3. Layer 1: Draw the solid background color selected by the user
//   //     ctx.fillStyle = shirtColor;
//   //     ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

//   //     // 4. Layer 2: Draw the shirt itself using 'multiply' to bake in the shadows and creases
//   //     ctx.globalCompositeOperation = 'multiply';
//   //     ctx.drawImage(tShirtImage, 0, 0, exportCanvas.width, exportCanvas.height);

//   //     // Reset blend mode back to normal for the design artwork
//   //     ctx.globalCompositeOperation = 'source-over';

//   //     // 5. Layer 3: Extract the raw artwork from your interactive Fabric canvas
//   //     const fabricDataUrl = canvas.toDataURL({
//   //       format: 'png',
//   //       quality: 1.0,
//   //     });

//   //     const designImage = new Image();
//   //     designImage.src = fabricDataUrl;
//   //     designImage.onload = () => {
//   //       // 6. Calculate exactly where the design should sit based on your 12% top CSS placement
//   //       const targetTop = exportCanvas.height * 0.12;
//   //       // const targetLeft = (exportCanvas.width - canvas.width) / 2;

//   //       const designWidth = exportCanvas.width * 0.42;
//   //       const targetLeft = (exportCanvas.width - designWidth) / 2;


//   //       // Draw the artwork onto the stitched template
//   //       // ctx.drawImage(designImage, targetLeft, targetTop);


//   //       const designHeight = (canvas.height / canvas.width) * designWidth;

//   //       ctx.drawImage(
//   //         designImage,
//   //         targetLeft,
//   //         targetTop,
//   //         designWidth,
//   //         designHeight
//   //       );


//   //       // 7. Trigger the browser download pipeline
//   //       const link = document.createElement('a');
//   //       link.download = 'exact-custom-tshirt.png';
//   //       link.href = exportCanvas.toDataURL('image/png');
//   //       link.click();
//   //     };
//   //   };
//   // };


//   const exportDesign = () => {
//   if (!canvas) return;

//   canvas.discardActiveObject();
//   canvas.renderAll();

//   const tShirtImage = new Image();
//   tShirtImage.crossOrigin = "anonymous";
//   tShirtImage.src = tshirtUrl;

//   tShirtImage.onload = () => {
//     const exportCanvas = document.createElement('canvas');

//     exportCanvas.width = tShirtImage.naturalWidth;
//     exportCanvas.height = tShirtImage.naturalHeight;

//     const ctx = exportCanvas.getContext('2d');

//     // Shirt Color
//     ctx.fillStyle = shirtColor;
//     ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

//     // Shirt Texture
//     ctx.globalCompositeOperation = 'multiply';

//     ctx.drawImage(
//       tShirtImage,
//       0,
//       0,
//       exportCanvas.width,
//       exportCanvas.height
//     );

//     ctx.globalCompositeOperation = 'source-over';

//     // Fabric Design
//     const fabricDataUrl = canvas.toDataURL({
//       format: 'png',
//       quality: 1,
//       multiplier: 2,
//     });

//     const designImage = new Image();
//     designImage.src = fabricDataUrl;

//     designImage.onload = () => {

//       // SCALE DESIGN PROPERLY
//       const designWidth = exportCanvas.width * 0.42;

//       const designHeight =
//         (canvas.height / canvas.width) * designWidth;

//       const targetLeft =
//         (exportCanvas.width - designWidth) / 2;

//       const targetTop =
//         exportCanvas.height * 0.12;

//       ctx.drawImage(
//         designImage,
//         targetLeft,
//         targetTop,
//         designWidth,
//         designHeight
//       );

//       const link = document.createElement('a');

//       link.download = 'custom-tshirt.png';

//       link.href = exportCanvas.toDataURL('image/png');

//       link.click();
//     };
//   };
// };



//   // const tshirtUrl = "/tshirt_PNG5435.png";
//   const tshirtUrl = "/customise.webp";


//   return (
//     <div className="min-h-screen w-full flex flex-col bg-gray-100 justify-between m-0 p-0 overflow-x-hidden">

//       {/* TOP: MAIN PREVIEW AREA (Takes up maximum screen space) */}
//       <div className="flex-1 w-full flex items-center justify-center p-4 md:p-10">
//         <div className="relative" ref={previewAreaRef}>
//           <div
//             className="relative transition-all duration-500 shadow-2xl rounded-3xl"
//             style={{
//               backgroundColor: shirtColor,
//               WebkitMaskImage: `url(${tshirtUrl})`,
//               maskImage: `url(${tshirtUrl})`,
//               WebkitMaskSize: 'contain',
//               maskSize: 'contain',
//               WebkitMaskRepeat: 'no-repeat',
//               maskRepeat: 'no-repeat'
//             }}
//           >
//             {/* Base Shadow Matrix Layer */}
//             {/* <img
//               src={tshirtUrl}
//               alt="T-shirt Base"
//               className="w-[840px] sm:w-[700px] md:w-[450px] mix-blend-multiply pointer-events-none block"
//             /> */}



//             <div
//               className="relative inline-block"
//               ref={previewAreaRef}
//             >
//               {/* SHIRT */}
//               <img
//                 src={tshirtUrl}
//                 alt="T-shirt"
//                 className="relative z-10 w-[840px] sm:w-[700px] md:w-[450px] pointer-events-none select-none"
//                 style={{
//                   backgroundColor: shirtColor,
//                   mixBlendMode: 'multiply',
//                   filter: `drop-shadow(0 0 0 ${shirtColor})`,
//                 }}
//               />

//               {/* DESIGN AREA */}
//               <div className="absolute top-[12%] left-1/2 -translate-x-1/2 z-20">
//                 <CustomizerCanvas canvas={canvas} setCanvas={setCanvas} />
//               </div>
//             </div>
//             {/* Canvas Overlay Block */}
//             <div className="absolute top-[12%] left-1/2 -translate-x-1/2 z-20">
//               <CustomizerCanvas canvas={canvas} setCanvas={setCanvas} />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM: CONTROLS TOOLBAR (FULL-WIDTH STRIP, SIDE-BY-SIDE INLINE BUTTONS) */}
//       <div className="w-full bg-white px-6 py-4 shadow-[0_-12px_30px_-5px_rgba(0,0,0,0.06)] border-t border-gray-200/60 z-30-width">
//         <div className="w-full flex flex-row items-center justify-between gap-4 overflow-x-auto scrollbar-none">

//           {/* LEFT SIDE: CREATIVE DESIGN TOOLS (Bound together, sitting side-by-side) */}
//           <div className="flex flex-row items-center gap-6 shrink-0">

//             {/* Tool 1: Dynamic Color Picker */}
//             <div className="flex items-center gap-2 border border-gray-200 p-1.5 rounded-xl bg-gray-50/80">

//               <span className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1.5 select-none">
//                 Color
//               </span>

//               <input
//                 type="color"
//                 value={shirtColor}
//                 onChange={(e) => setShirtColor(e.target.value)}
//                 className="w-10 h-8 rounded-lg cursor-pointer border border-gray-200 shadow-sm bg-transparent"
//               />

//             </div>


//             <div className="flex items-center gap-2 border border-gray-200 p-1.5 rounded-xl bg-gray-50/80">

//               <span className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1.5 select-none">
//                 Text
//               </span>

//               <input
//                 type="color"
//                 value={textColor}
//                 onChange={(e) => {
//                   setTextColor(e.target.value);

//                   if (canvas) {
//                     const activeObject = canvas.getActiveObject();

//                     if (activeObject && activeObject.type === 'i-text') {
//                       activeObject.set('fill', e.target.value);
//                       canvas.renderAll();
//                     }
//                   }
//                 }}
//                 className="w-10 h-8 rounded-lg cursor-pointer border border-gray-200 shadow-sm bg-transparent"
//               />

//             </div>

//             {/* Tool 2: Add Typography Layer */}
//             <button
//               onClick={addText}
//               className="px-5 py-2.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl font-semibold hover:bg-blue-600 hover:text-white active:scale-[0.97] transition-all text-sm shadow-sm tracking-wide"
//             >
//               Add Text
//             </button>

//             {/* Tool 3: Graphic / Logo File Upload Selector */}
//             <label className="px-5 py-2.5 bg-gray-50 text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-900 hover:text-white hover:border-gray-900 active:scale-[0.97] transition-all text-sm cursor-pointer shadow-sm text-center tracking-wide">

//               <span>Upload Image</span>

//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageUpload}
//                 className="hidden"
//               />

//             </label>

//           </div>


//           <div className="shrink-0">
//             <button
//               onClick={exportDesign}
//               className="w-auto whitespace-nowrap px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 active:scale-[0.97] transition-all text-sm shadow-md tracking-wider uppercase text-center"
//             >
//               Export Design
//             </button>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// }



// import React, { useEffect, useRef, useState } from 'react';
// import * as fabric from 'fabric';

// function Customizer() {

//   // -----------------------------------
//   // REFS
//   // -----------------------------------
//   const shirtRef = useRef(null);

//   const frontCanvasRef = useRef(null);
//   const backCanvasRef = useRef(null);

//   // -----------------------------------
//   // STATES
//   // -----------------------------------
//   const [frontCanvas, setFrontCanvas] =
//     useState(null);

//   const [backCanvas, setBackCanvas] =
//     useState(null);

//   const [shirtColor, setShirtColor] =
//     useState('#ffffff');

//   const [textColor, setTextColor] =
//     useState('#000000');

//   // -----------------------------------
//   // TSHIRT IMAGE
//   // -----------------------------------
//   const tshirtUrl = '/customise.webp';

//   // -----------------------------------
//   // INIT FABRIC
//   // -----------------------------------
//   useEffect(() => {

//     const front = new fabric.Canvas(
//       frontCanvasRef.current,
//       {
//         width: 860,
//         height: 820,
//         backgroundColor: 'transparent',
//         preserveObjectStacking: true,
//       }
//     );

//     const back = new fabric.Canvas(
//       backCanvasRef.current,
//       {
//         width: 260,
//         height: 320,
//         backgroundColor: 'transparent',
//         preserveObjectStacking: true,
//       }
//     );

//     // ACTIVE CANVAS TRACKING
//     front.on('mouse:down', () => {
//       window.activeCanvas = front;
//     });

//     back.on('mouse:down', () => {
//       window.activeCanvas = back;
//     });

//     // DEFAULT ACTIVE
//     window.activeCanvas = front;

//     setFrontCanvas(front);
//     setBackCanvas(back);

//     return () => {
//       front.dispose();
//       back.dispose();
//     };

//   }, []);

//   // -----------------------------------
//   // GET ACTIVE CANVAS
//   // -----------------------------------
//   const getActiveCanvas = () => {

//     return (
//       window.activeCanvas ||
//       frontCanvas
//     );
//   };

//   // -----------------------------------
//   // ADD TEXT
//   // -----------------------------------
//   const addText = () => {

//     const canvas =
//       getActiveCanvas();

//     if (!canvas) return;

//     const text =
//       new fabric.IText(
//         'Edit Me',
//         {
//           left: 70,
//           top: 100,
//           fontSize: 28,
//           fill: textColor,
//           fontFamily: 'Arial',

//           cornerStyle: 'circle',
//           cornerColor: '#2563eb',
//           borderColor: '#2563eb',
//           transparentCorners: false,
//         }
//       );

//     canvas.add(text);

//     canvas.setActiveObject(text);

//     canvas.renderAll();
//   };

//   // -----------------------------------
//   // CHANGE TEXT COLOR
//   // -----------------------------------
//   const handleTextColor = (
//     color
//   ) => {

//     setTextColor(color);

//     const canvas =
//       getActiveCanvas();

//     if (!canvas) return;

//     const activeObject =
//       canvas.getActiveObject();

//     if (
//       activeObject &&
//       activeObject.type ===
//         'i-text'
//     ) {

//       activeObject.set(
//         'fill',
//         color
//       );

//       canvas.renderAll();
//     }
//   };

//   // -----------------------------------
//   // IMAGE UPLOAD
//   // -----------------------------------
//   const handleImageUpload =
//     async (e) => {

//       const file =
//         e.target.files[0];

//       if (!file) return;

//       const canvas =
//         getActiveCanvas();

//       if (!canvas) return;

//       try {

//         const imageURL =
//           URL.createObjectURL(
//             file
//           );

//         const img =
//           await fabric.FabricImage.fromURL(
//             imageURL
//           );

//         img.set({
//           left: 60,
//           top: 100,
//           scaleX: 0.4,
//           scaleY: 0.4,
//         });

//         canvas.add(img);

//         canvas.setActiveObject(
//           img
//         );

//         canvas.renderAll();

//       } catch (err) {

//         console.error(err);
//       }
//     };

//   // -----------------------------------
//   // DELETE SELECTED
//   // -----------------------------------
//   const deleteSelected = () => {

//     const canvas =
//       getActiveCanvas();

//     if (!canvas) return;

//     const activeObject =
//       canvas.getActiveObject();

//     if (activeObject) {

//       canvas.remove(
//         activeObject
//       );

//       canvas.renderAll();
//     }
//   };

//   // -----------------------------------
//   // EXPORT
//   // -----------------------------------
//   const exportDesign = () => {

//     if (
//       frontCanvas
//     )
//       return;

//     frontCanvas.discardActiveObject();
    

//     frontCanvas.renderAll();
    

//     const shirtImage =
//       new Image();

//     shirtImage.crossOrigin =
//       'anonymous';

//     shirtImage.src =
//       tshirtUrl;

//     shirtImage.onload = () => {

//       const exportCanvas =
//         document.createElement(
//           'canvas'
//         );

//       exportCanvas.width =
//         shirtImage.naturalWidth;

//       exportCanvas.height =
//         shirtImage.naturalHeight;

//       const ctx =
//         exportCanvas.getContext(
//           '2d'
//         );

//       // -----------------------------------
//       // SHIRT COLOR
//       // -----------------------------------
//       ctx.fillStyle =
//         shirtColor;

//       ctx.fillRect(
//         0,
//         0,
//         exportCanvas.width,
//         exportCanvas.height
//       );

//       // -----------------------------------
//       // SHIRT TEXTURE
//       // -----------------------------------
//       ctx.globalCompositeOperation =
//         'multiply';

//       ctx.drawImage(
//         shirtImage,
//         0,
//         0,
//         exportCanvas.width,
//         exportCanvas.height
//       );

//       ctx.globalCompositeOperation =
//         'source-over';

//       // -----------------------------------
//       // GET DOM POSITIONS
//       // -----------------------------------
//       const shirtBounds =
//         shirtRef.current.getBoundingClientRect();

//       const scaleX =
//         exportCanvas.width /
//         shirtBounds.width;

//       const scaleY =
//         exportCanvas.height /
//         shirtBounds.height;

//       // -----------------------------------
//       // FRONT
//       // -----------------------------------
//       const frontBounds =
//         frontCanvasRef.current.getBoundingClientRect();

//       const frontData =
//         frontCanvas.toDataURL({
//           format: 'png',
//           multiplier: 3,
//         });

//       const frontImg =
//         new Image();

//       frontImg.src =
//         frontData;

//       frontImg.onload = () => {

//         const frontX =
//           (frontBounds.left -
//             shirtBounds.left) *
//           scaleX;

//         const frontY =
//           (frontBounds.top -
//             shirtBounds.top) *
//           scaleY;

//         const frontWidth =
//           frontBounds.width *
//           scaleX;

//         const frontHeight =
//           frontBounds.height *
//           scaleY;

//         ctx.drawImage(
//           frontImg,
//           frontX,
//           frontY,
//           frontWidth,
//           frontHeight
//         );

//         // -----------------------------------
//         // BACK
//         // -----------------------------------
//         const backBounds =
//           backCanvasRef.current.getBoundingClientRect();

//         const backData =
//           backCanvas.toDataURL({
//             format: 'png',
//             multiplier: 3,
//           });

//         const backImg =
//           new Image();

//         backImg.src =
//           backData;

//         backImg.onload = () => {

//           const backX =
//             (backBounds.left -
//               shirtBounds.left) *
//             scaleX;

//           const backY =
//             (backBounds.top -
//               shirtBounds.top) *
//             scaleY;

//           const backWidth =
//             backBounds.width *
//             scaleX;

//           const backHeight =
//             backBounds.height *
//             scaleY;

//           ctx.drawImage(
//             backImg,
//             backX,
//             backY,
//             backWidth,
//             backHeight
//           );

//           // -----------------------------------
//           // DOWNLOAD
//           // -----------------------------------
//           const link =
//             document.createElement(
//               'a'
//             );

//           link.download =
//             'custom-tshirt.png';

//           link.href =
//             exportCanvas.toDataURL(
//               'image/png'
//             );

//           link.click();
//         };
//       };
//     };
//   };

//   return (

//     <div className="min-h-screen bg-gray-100 flex flex-col">

//       {/* PREVIEW */}
//       <div className="flex-1 flex items-center justify-center p-8">

//         <div
//           ref={shirtRef}
//           className="relative rounded-3xl overflow-hidden"
//           style={{
//             backgroundColor:
//               shirtColor,
//           }}
//         >

//           {/* SHIRT */}
//           <img
//             src={tshirtUrl}
//             alt="Tshirt"
//             className="w-[1100px] max-w-full pointer-events-none select-none"
//             style={{
//               mixBlendMode:
//                 'multiply',
//             }}
//           />

//           {/* FRONT CANVAS */}
//           <div className="absolute top-[10%] left-[6%] ">

//             <canvas
//               ref={
//                 frontCanvasRef
//               }
//             />

//           </div>

       

//         </div>

//       </div>

//       {/* TOOLBAR */}
//       <div className="bg-white border-t px-6 py-4 shadow-lg">

//         <div className="flex flex-wrap gap-4 justify-between items-center">

//           {/* LEFT */}
//           <div className="flex flex-wrap gap-4 items-center">

//             {/* SHIRT COLOR */}
//             <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50">

//               <span className="text-sm font-semibold">
//                 Shirt
//               </span>

//               <input
//                 type="color"
//                 value={
//                   shirtColor
//                 }
//                 onChange={(e) =>
//                   setShirtColor(
//                     e.target.value
//                   )
//                 }
//                 className="w-10 h-10 cursor-pointer"
//               />

//             </div>

//             {/* TEXT COLOR */}
//             <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50">

//               <span className="text-sm font-semibold">
//                 Text
//               </span>

//               <input
//                 type="color"
//                 value={
//                   textColor
//                 }
//                 onChange={(e) =>
//                   handleTextColor(
//                     e.target.value
//                   )
//                 }
//                 className="w-10 h-10 cursor-pointer"
//               />

//             </div>

//             {/* ADD TEXT */}
//             <button
//               onClick={addText}
//               className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold"
//             >
//               Add Text
//             </button>

//             {/* UPLOAD */}
//             <label className="px-5 py-2 rounded-xl bg-gray-900 text-white font-semibold cursor-pointer">

//               Upload Image

//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={
//                   handleImageUpload
//                 }
//                 className="hidden"
//               />

//             </label>

//             {/* DELETE */}
//             <button
//               onClick={
//                 deleteSelected
//               }
//               className="px-5 py-2 rounded-xl bg-red-600 text-white font-semibold"
//             >
//               Delete
//             </button>

//           </div>

//           {/* EXPORT */}
//           <button
//             onClick={
//               exportDesign
//             }
//             className="px-6 py-3 rounded-xl bg-green-600 text-white font-bold"
//           >
//             Export
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Customizer;




import React, { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric';

function Customizer() {

  // -----------------------------------
  // REFS
  // -----------------------------------
  const shirtRef = useRef(null);
  const frontCanvasRef = useRef(null);

  // -----------------------------------
  // STATES
  // -----------------------------------
  const [frontCanvas, setFrontCanvas] =
    useState(null);

  const [shirtColor, setShirtColor] =
    useState('#ffffff');

  const [textColor, setTextColor] =
    useState('#000000');

  // -----------------------------------
  // TSHIRT IMAGE
  // -----------------------------------
  const tshirtUrl = '/customise.webp';

  // -----------------------------------
  // INIT FABRIC
  // -----------------------------------
  useEffect(() => {

    const front = new fabric.Canvas(
      frontCanvasRef.current,
      {
        width: 980,
        height: 820,
        backgroundColor: 'transparent',
        preserveObjectStacking: true,
      }
    );

    // ACTIVE CANVAS
    window.activeCanvas = front;

    front.on('mouse:down', () => {
      window.activeCanvas = front;
    });

    setFrontCanvas(front);

    return () => {
      front.dispose();
    };

  }, []);

  // -----------------------------------
  // GET ACTIVE CANVAS
  // -----------------------------------
  const getActiveCanvas = () => {

    return (
      window.activeCanvas ||
      frontCanvas
    );
  };

  // -----------------------------------
  // ADD TEXT
  // -----------------------------------
  const addText = () => {

    const canvas =
      getActiveCanvas();

    if (!canvas) return;

    const text =
      new fabric.IText(
        'Edit Me',
        {
          left: 70,
          top: 100,
          fontSize: 28,
          fill: textColor,
          fontFamily: 'Arial',

          cornerStyle: 'circle',
          cornerColor: '#2563eb',
          borderColor: '#2563eb',
          transparentCorners: false,
        }
      );

    canvas.add(text);

    canvas.setActiveObject(text);

    canvas.renderAll();
  };

  // -----------------------------------
  // CHANGE TEXT COLOR
  // -----------------------------------
  const handleTextColor = (
    color
  ) => {

    setTextColor(color);

    const canvas =
      getActiveCanvas();

    if (!canvas) return;

    const activeObject =
      canvas.getActiveObject();

    if (
      activeObject &&
      activeObject.type ===
        'i-text'
    ) {

      activeObject.set(
        'fill',
        color
      );

      canvas.renderAll();
    }
  };

  // -----------------------------------
  // IMAGE UPLOAD
  // -----------------------------------
  const handleImageUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      const canvas =
        getActiveCanvas();

      if (!canvas) return;

      try {

        const imageURL =
          URL.createObjectURL(
            file
          );

        const img =
          await fabric.FabricImage.fromURL(
            imageURL
          );

        img.set({
          left: 60,
          top: 100,
          scaleX: 0.4,
          scaleY: 0.4,
        });

        canvas.add(img);

        canvas.setActiveObject(
          img
        );

        canvas.renderAll();

      } catch (err) {

        console.error(err);
      }
    };

  // -----------------------------------
  // DELETE SELECTED
  // -----------------------------------
  const deleteSelected = () => {

    const canvas =
      getActiveCanvas();

    if (!canvas) return;

    const activeObject =
      canvas.getActiveObject();

    if (activeObject) {

      canvas.remove(
        activeObject
      );

      canvas.renderAll();
    }
  };

  // -----------------------------------
  // EXPORT
  // -----------------------------------
  const exportDesign = () => {

    // FIXED CONDITION
    if (!frontCanvas) return;

    frontCanvas.discardActiveObject();

    frontCanvas.renderAll();

    const shirtImage =
      new Image();

    shirtImage.crossOrigin =
      'anonymous';

    shirtImage.src =
      tshirtUrl;

    shirtImage.onload = () => {

      const exportCanvas =
        document.createElement(
          'canvas'
        );

      exportCanvas.width =
        shirtImage.naturalWidth;

      exportCanvas.height =
        shirtImage.naturalHeight;

      const ctx =
        exportCanvas.getContext(
          '2d'
        );

      // -----------------------------------
      // SHIRT COLOR
      // -----------------------------------
      ctx.fillStyle =
        shirtColor;

      ctx.fillRect(
        0,
        0,
        exportCanvas.width,
        exportCanvas.height
      );

      // -----------------------------------
      // SHIRT TEXTURE
      // -----------------------------------
      ctx.globalCompositeOperation =
        'multiply';

      ctx.drawImage(
        shirtImage,
        0,
        0,
        exportCanvas.width,
        exportCanvas.height
      );

      ctx.globalCompositeOperation =
        'source-over';

      // -----------------------------------
      // REAL DOM POSITION
      // -----------------------------------
      const shirtBounds =
        shirtRef.current.getBoundingClientRect();

      const canvasBounds =
        frontCanvasRef.current.getBoundingClientRect();

      const scaleX =
        exportCanvas.width /
        shirtBounds.width;

      const scaleY =
        exportCanvas.height /
        shirtBounds.height;

      // -----------------------------------
      // CANVAS IMAGE
      // -----------------------------------
      const designData =
        frontCanvas.toDataURL({
          format: 'png',
          multiplier: 3,
        });

      const designImg =
        new Image();

      designImg.src =
        designData;

      designImg.onload = () => {

        const designX =
          (canvasBounds.left -
            shirtBounds.left) *
          scaleX;

        const designY =
          (canvasBounds.top -
            shirtBounds.top) *
          scaleY;

        const designWidth =
          canvasBounds.width *
          scaleX;

        const designHeight =
          canvasBounds.height *
          scaleY;

        ctx.drawImage(
          designImg,
          designX,
          designY,
          designWidth,
          designHeight
        );

        // -----------------------------------
        // DOWNLOAD
        // -----------------------------------
        const link =
          document.createElement(
            'a'
          );

        link.download =
          'custom-tshirt.png';

        link.href =
          exportCanvas.toDataURL(
            'image/png'
          );

        link.click();
      };
    };
  };

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* PREVIEW */}
      <div className="flex-1 flex items-center justify-center p-8">

        <div
          ref={shirtRef}
          className="relative rounded-3xl overflow-hidden"
          style={{
            backgroundColor:
              shirtColor,
          }}
        >

          {/* SHIRT */}
          <img
            src={tshirtUrl}
            alt="Tshirt"
            className="w-[1100px] max-w-full pointer-events-none select-none"
            style={{
              mixBlendMode:
                'multiply',
            }}
          />

          {/* EDIT AREA */}
          <div className="absolute top-[10%] left-[6%]">

            <canvas
              ref={
                frontCanvasRef
              }
            />

          </div>

        </div>

      </div>

      {/* TOOLBAR */}
      <div className="bg-white border-t px-6 py-4 shadow-lg">

        <div className="flex flex-wrap gap-4 justify-between items-center">

          {/* LEFT */}
          <div className="flex flex-wrap gap-4 items-center">

            {/* SHIRT COLOR */}
            <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50">

              <span className="text-sm font-semibold">
                Shirt
              </span>

              <input
                type="color"
                value={
                  shirtColor
                }
                onChange={(e) =>
                  setShirtColor(
                    e.target.value
                  )
                }
                className="w-10 h-10 cursor-pointer"
              />

            </div>

            {/* TEXT COLOR */}
            <div className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-50">

              <span className="text-sm font-semibold">
                Text
              </span>

              <input
                type="color"
                value={
                  textColor
                }
                onChange={(e) =>
                  handleTextColor(
                    e.target.value
                  )
                }
                className="w-10 h-10 cursor-pointer"
              />

            </div>

            {/* ADD TEXT */}
            <button
              onClick={addText}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold"
            >
              Add Text
            </button>

            {/* UPLOAD */}
            <label className="px-5 py-2 rounded-xl bg-gray-900 text-white font-semibold cursor-pointer">

              Upload Image

              <input
                type="file"
                accept="image/*"
                onChange={
                  handleImageUpload
                }
                className="hidden"
              />

            </label>

            {/* DELETE */}
            <button
              onClick={
                deleteSelected
              }
              className="px-5 py-2 rounded-xl bg-red-600 text-white font-semibold"
            >
              Delete
            </button>

          </div>

          {/* EXPORT */}
          <button
            onClick={
              exportDesign
            }
            className="px-6 py-3 rounded-xl bg-green-600 text-white font-bold"
          >
            Export
          </button>

        </div>

      </div>

    </div>
  );
}

export default Customizer;