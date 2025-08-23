// import React, { useState, useMemo } from 'react';

// function generatePalette(seed) {
//   const palette = [];
//   for (let i = 0; i < 5; i++) {
//     const hue = (seed * (i + 1) * 47) % 360;
//     palette.push(`hsl(${hue}, 70%, 50%)`);
//   }
//   return palette;
// }

// const ColorPalette = () => {
//   const [seed, setSeed] = useState(1);
//   const [renderCount, setRenderCount] = useState();

//   const palette = useMemo(() => {
//     console.log('Generating new palette...');
//     return generatePalette(seed);
//   }, [seed]);

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>useMemo Color Palette Generator</h2>

//       <input
//         type="number"
//         value={seed}
//         onChange={(e) => setSeed(Number(e.target.value))}
//       />

//       <div style={{ display: 'flex', marginTop: '20px', gap: '10px' }}>
//         {palette.map((color, index) => (
//           <div
//             key={index}
//             style={{
//               width: '80px',
//               height: '80px',
//               backgroundColor: color,
//               borderRadius: '8px',
//             }}
//           />
//         ))}
//       </div>

//       <button onClick={() => setRenderCount(renderCount + 1)}>
//         Re-render without changing seed
//       </button>
//     </div>
//   );
// };

// export default ColorPalette;

// import React, { useState, useMemo } from 'react';

// const generateLayout = (items, columns) => {
//     console.log('Generating layout');
//     const layout = [];

//     for (let i = 0; i < items.length; i++) {
//         layout.push({
//             id: items[i],
//             column: i % columns,
//             row: Math.floor(i / columns),
//         });
//     }

//     return layout;
// };

// const GridLayout = () => {
//     const [columns, setColumns] = useState(3);
//     const items = useMemo(() => Array.from({ length: 12 }, (_, i) => `Item ${i + 1}`), []);

//     const layout = useMemo(() => generateLayout(items, columns), [items, columns]);

//     return (
//         <div style={{ padding: '20px' }}>
//             <h2> Responsive Grid Layout (Memoized)</h2>

//             <label>
//                 Columns:
//                 <input
//                     type="number"
//                     value={columns}
//                     min={1}
//                     max={6}
//                     onChange={(e) => setColumns(Number(e.target.value))}
//                     style={{ marginLeft: '10px' }}
//                 />
//             </label>

//             <div
//                 style={{
//                     display: 'grid',
//                     gridTemplateColumns: `repeat(${columns}, 1fr)`,
//                     gap: '10px',
//                     marginTop: '20px',
//                 }}
//             >
//                 {layout.map((block) => (
//                     <div
//                         key={block.id}
//                         style={{
//                             backgroundColor: '#f1f1f1',
//                             padding: '20px',
//                             border: '1px solid #ccc',
//                             textAlign: 'center',
//                             borderRadius: '6px',
//                         }}
//                     >
//                         {block.id}
//                         <br />
//                         <small>Row: {block.row}, Col: {block.column}</small>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default GridLayout;

import React, { useEffect, useState } from 'react'

const Usememo = () => {
    const[num,setnum]=useState(0);
    const[dark,setdark]=useState(false);


    const value=Usememo(()=>{
        return slowfunc(num);
    },[num]);
     const theme={
        backgroundColor:dark?"black":"white",
        color:dark?"white":"black",
     };
     useEffect(()=>{
        console.log("theme changed");

     },[theme]);


  return (
    <div>
      <input type= "Number" value={number} onChange={(e)=>setnum(e.target.value)}></input>
      <button onClick={()=>{
        setdark((curr)=!curr)
      }}>Button for toogling</button>
      <div style={theme}>{value}</div>
    </div>
  )
}
export default Usememo


