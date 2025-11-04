// import React, { useEffect, useRef } from "react";
// import { Image, Transformer } from "react-konva";
// import useImage from "use-image";


// const Laser = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const shapeRef = useRef();
//   const transformerRef = useRef();
//   const [img] = useImage("/c-laser1.png");

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([shapeRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   return (
//     <>
//       <Image
//         onClick={onSelect}
//         ref={shapeRef}
//         image={img}
//         {...shapeProps}
//         draggable
//         onDragEnd={(e) => {
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           });
//         }}
//       />
//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={[]}
//         />
//       )}
//     </>
//   );
// };

// export default Laser;















// import React, { useEffect, useRef } from "react";
// import { Image, Line, Transformer, Group } from "react-konva";
// import useImage from "use-image";

// const Laser = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const transformerRef = useRef();
//   const [img] = useImage("/c-laser1.png"); // make sure this image exists in /public

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([groupRef.current]);
//       transformerRef.current.getLayer().batchDraw();
      
//     }
//   }, [isSelected]);

//   return (
//     <>
//       <Group
//         {...shapeProps}
//         ref={groupRef}
//         draggable
//         onClick={onSelect}
//         onDragEnd={(e) => {
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           });
//         }}
//         onTransformEnd={(e) => {
//           const node = groupRef.current;
//           onChange({
//             ...shapeProps,
//             rotation: node.rotation(),
//             scaleX: node.scaleX(),
//             scaleY: node.scaleY(),
//           });
//         }}
//       >
//         {/* Laser image */}
//         <Image image={img} width={100} height={30} offsetY={15} />

//         {/* Red laser line extending from image forward */}
//         <Line
//           points={[100, 0, window.innerWidth, 0]}
//           stroke="red"
//           strokeWidth={2}
//           lineCap="round"
//         />
//       </Group>

//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={[]}
          

         
//         />
//       )}
//     </>
//   );
// };

// export default Laser;

 // ref={transformerRef}
          // rotateEnabled={true}
          // enabledAnchors={[]}
          // rotationSnaps={[0, 45, 90, 135, 180]}
          // anchorStroke="black"
          // anchorFill="white"
          // anchorSize={10}
          // borderStroke="gray"
          // borderDash={[4, 4]}


















// import React, { useRef } from "react";
// import { Image, Line, Transformer, Group } from "react-konva";
// import useImage from "use-image";

// const Laser = ({ shapeProps, endPoint = null, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const [img] = useImage("/c-laser1.png");

//   const ellipseOffsetX = shapeProps.offsetFront ?? 50; // same as used when computing intersection
//   const rotationDeg = shapeProps.rotation || 0;
//   const rotRad = (rotationDeg * Math.PI) / 180;

//   // Compute local laser start (image front)
//   const startLocalX = ellipseOffsetX;
//   const startLocalY = 0;

//   // Compute endpoint
//   const farLen = 2000;
//   let endLocalX, endLocalY;

//   if (endPoint) {
//     // Convert world endpoint to local group coordinates
//     const dx = endPoint.x - shapeProps.x;
//     const dy = endPoint.y - shapeProps.y;
//     const cosA = Math.cos(-rotRad);
//     const sinA = Math.sin(-rotRad);
//     endLocalX = dx * cosA - dy * sinA;
//     endLocalY = dx * sinA + dy * cosA;
//   } else {
//     // Extend forward along direction
//     endLocalX = startLocalX + farLen;
//     endLocalY = startLocalY;
//   }

//   return (
//     <>
//       <Group
//         ref={groupRef}
//         x={shapeProps.x}
//         y={shapeProps.y}
//         rotation={rotationDeg}
//         draggable
//         onClick={onSelect}
//         onDragEnd={(e) =>
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           })
//         }
//         onTransformEnd={() => {
//           const node = groupRef.current;
//           onChange({
//             ...shapeProps,
//             rotation: node.rotation(),
//             scaleX: node.scaleX(),
//             scaleY: node.scaleY(),
//           });
//         }}
//       >
//         {/* Laser image */}
//         <Image image={img} width={100} height={30} offsetY={15} offsetX={0} />

//         {/* Laser beam (red line) — now inside the same group */}
//         <Line
//           points={[startLocalX, startLocalY, endLocalX, endLocalY]}
//           stroke="red"
//           strokeWidth={2}
//           lineCap="round"
//         />
//       </Group>

//       {/* Transformer for the group */}
//       {isSelected && (
//         <Transformer
//           nodes={[groupRef.current]}
//           rotateEnabled={true}
//           enabledAnchors={[]}
//         />
//       )}
//     </>
//   );
// };

// export default Laser;









// import React, { useRef } from "react";
// import { Image, Line, Transformer, Group } from "react-konva";
// import useImage from "use-image";

// /**
//  * props:
//  *  - shapeProps: { x, y, rotation, offsetFront }
//  *  - segments: { incident: {start,end}, inside: {start,end} | null, emergent: {start,end} | null }
//  */
// const Laser = ({ shapeProps, segments, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const [img] = useImage("/c-laser1.png");

//   const rotRad = ((shapeProps.rotation || 0) * Math.PI) / 180;
//   const offsetFront = shapeProps.offsetFront ?? 50;

//   // Draw lines in world coordinates (Layer-level), not inside Group, so they don't inherit group's transform
//   const incident = segments?.incident ?? null;
//   const inside = segments?.inside ?? null;
//   const emergent = segments?.emergent ?? null;

//   return (
//     <>
//       {/* Incident ray (red) */}
//       {incident && (
//         <Line points={[incident.start.x, incident.start.y, incident.end.x, incident.end.y]} stroke="red" strokeWidth={2} lineCap="round" />
//       )}

//       {/* Inside ray (blue) */}
//       {inside && (
//         <Line points={[inside.start.x, inside.start.y, inside.end.x, inside.end.y]} stroke="blue" strokeWidth={2.5} lineCap="round" dash={[6, 4]} />
//       )}

//       {/* Emergent ray (green) */}
//       {emergent && (
//         <Line points={[emergent.start.x, emergent.start.y, emergent.end.x, emergent.end.y]} stroke="green" strokeWidth={2.5} lineCap="round" />
//       )}

//       {/* Laser image group (draggable/rotatable) */}
//       <Group
//         ref={groupRef}
//         x={shapeProps.x}
//         y={shapeProps.y}
//         rotation={shapeProps.rotation || 0}
//         draggable
//         onClick={onSelect}
//         onDragEnd={(e) => onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })}
//         onTransformEnd={() => {
//           const node = groupRef.current;
//           onChange({ ...shapeProps, rotation: node.rotation(), scaleX: node.scaleX(), scaleY: node.scaleY() });
//         }}
//       >
//         <Image image={img} width={100} height={30} offsetY={15} offsetX={0} />
//       </Group>

//       {isSelected && <Transformer nodes={[groupRef.current]} rotateEnabled={true} enabledAnchors={[]} />}
//     </>
//   );
// };

// export default Laser;









import React, { useRef } from "react";
import { Image, Line, Transformer, Group } from "react-konva";
import useImage from "use-image";

/**
 * Laser now accepts:
 *  - shapeProps
 *  - segmentsList: array of { kind: 'incident'|'inside'|'emergent', start:{x,y}, end:{x,y} }
 *  - (backwards-compatible) segments: older object form (single lens) still supported
 */
const Laser = ({ shapeProps, segmentsList, segments, isSelected, onSelect, onChange }) => {
  const groupRef = useRef();
  const [img] = useImage("/c-laser1.png");

  // Accept either new array or old object
  let segs = [];
  if (Array.isArray(segmentsList)) {
    segs = segmentsList;
  } else if (segments && typeof segments === "object") {
    // Back-compat: convert single object into array
    if (segments.incident) segs.push({ kind: "incident", start: segments.incident.start, end: segments.incident.end });
    if (segments.inside) segs.push({ kind: "inside", start: segments.inside.start, end: segments.inside.end });
    if (segments.emergent) segs.push({ kind: "emergent", start: segments.emergent.start, end: segments.emergent.end });
  }

  const drawLineForKind = (s, idx) => {
    if (!s || !s.start || !s.end) return null;
    if (s.kind === "incident") {
      return <Line key={idx}  points={[s.start.x, s.start.y, s.end.x, s.end.y]} stroke="red" strokeWidth={2} lineCap="round" />;
    }
    if (s.kind === "inside") {
      return <Line key={idx} points={[s.start.x, s.start.y, s.end.x, s.end.y]} stroke="red" strokeWidth={2} lineCap="round" />;
    }
    if (s.kind === "emergent") {
      return <Line key={idx} points={[s.start.x, s.start.y, s.end.x, s.end.y]} stroke="red" strokeWidth={2} lineCap="round" />;
    }
    return null;
  };

  return (
    <>
      {/* Draw all segments (world coords) */}
      {segs.map((s, i) => drawLineForKind(s, i))}

      {/* Laser image group (draggable/rotatable) */}
      <Group
        ref={groupRef}
        x={shapeProps.x}
        y={shapeProps.y}
        rotation={shapeProps.rotation || 0}
        draggable
        onClick={onSelect}
        onDragEnd={(e) => onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const node = groupRef.current;
          onChange({ ...shapeProps, rotation: node.rotation(), scaleX: node.scaleX(), scaleY: node.scaleY() });
        }}
      >
        <Image image={img} width={100} height={30} offsetY={15} offsetX={0} />
      </Group>

      {isSelected && <Transformer nodes={[groupRef.current]} rotateEnabled={true} enabledAnchors={[]} />}
    </>
  );
};

export default Laser;
