// import { Stage, Layer, Ellipse, Transformer } from "react-konva";
// import { useState, useEffect, useRef } from "react";

// const initialEllipse = [
//   {
//     x: 200,
//     y: 200,
//     radiusX: 80,
//     radiusY: 50,
//     fill: "#b0bcd1",
//     id: "ellipse1",
//     name: "ellipse",
//     rotation: 0,
//   },
// ];

// const EllipseApp = () => {
//   const [ellipses, setEllipses] = useState(initialEllipse);
//   const [selectedIds, setSelectedIds] = useState([]);
//   const transformerRef = useRef();
//   const ellipseRefs = useRef(new Map());

//   // Update Transformer when selection changes
//   useEffect(() => {
//     if (selectedIds.length && transformerRef.current) {
//       const nodes = selectedIds
//         .map((id) => ellipseRefs.current.get(id))
//         .filter(Boolean);
//       transformerRef.current.nodes(nodes);
//     } else if (transformerRef.current) {
//       transformerRef.current.nodes([]);
//     }
//   }, [selectedIds]);

//   const handleStageClick = (e) => {
//     // If clicked on empty area - remove all selections
//     if (e.target === e.target.getStage()) {
//       setSelectedIds([]);
//       return;
//     }

//     // Do nothing if clicked NOT on ellipse
//     if (!e.target.hasName("ellipse")) return;

//     const clickedId = e.target.id();
//     const isSelected = selectedIds.includes(clickedId);

//     if (!isSelected) {
//       setSelectedIds([clickedId]);
//     }
//   };

//   const handleTransformEnd = (e) => {
//     const id = e.target.id();
//     const node = e.target;
//     const scaleX = node.scaleX();
//     const scaleY = node.scaleY();
//     node.scaleX(1);
//     node.scaleY(1);

//     setEllipses((prev) =>
//       prev.map((el) =>
//         el.id === id
//           ? {
//               ...el,
//               x: node.x(),
//               y: node.y(),
//               radiusX: el.radiusX * scaleX,
//               radiusY: el.radiusY * scaleY,
//               rotation: node.rotation(),
//             }
//           : el
//       )
//     );
//   };

//   return (
//     <Stage
//       width={window.innerWidth}
//       height={window.innerHeight}
//       onClick={handleStageClick}
//       style={{ backgroundColor: "#f4f4f4" }}
//     >
//       <Layer>
//         {ellipses.map((el) => (
//           <Ellipse
//             key={el.id}
//             id={el.id}
//             x={el.x}
//             y={el.y}
//             radiusX={el.radiusX}
//             radiusY={el.radiusY}
//             fill={el.fill}
//             name={el.name}
//             rotation={el.rotation}
//             draggable
//             ref={(node) => node && ellipseRefs.current.set(el.id, node)}
//             onTransformEnd={handleTransformEnd}
//           />
//         ))}

//         <Transformer ref={transformerRef} />
//       </Layer>
//     </Stage>
//   );
// };

// export default EllipseApp;






// import { Stage, Layer, Ellipse, Transformer } from "react-konva";
// import { useState, useEffect, useRef } from "react";

// const initialEllipse = [
//   {
//     x: 200,
//     y: 200,
//     radiusX: 50,
//     radiusY: 80,
//     fill: "#b0bcd1",
//     id: "ellipse1",
//     name: "ellipse",
//     rotation: 0,
//   },
// ];

// const EllipseApp = () => {
//   const [ellipses, setEllipses] = useState(initialEllipse);
//   const [selectedIds, setSelectedIds] = useState([]);
//   const transformerRef = useRef();
//   const ellipseRefs = useRef(new Map());

//   // Update Transformer when selection changes
//   useEffect(() => {
//     if (selectedIds.length && transformerRef.current) {
//       const nodes = selectedIds
//         .map((id) => ellipseRefs.current.get(id))
//         .filter(Boolean);
//       transformerRef.current.nodes(nodes);
//       transformerRef.current.getLayer().batchDraw();
//     } else if (transformerRef.current) {
//       transformerRef.current.nodes([]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [selectedIds]);

//   const handleStageClick = (e) => {
//     // If clicked on empty area - remove selection
//     if (e.target === e.target.getStage()) {
//       setSelectedIds([]);
//       return;
//     }

//     // If clicked NOT on ellipse
//     if (!e.target.hasName("ellipse")) return;

//     const clickedId = e.target.id();
//     const isSelected = selectedIds.includes(clickedId);

//     // Select clicked ellipse
//     if (!isSelected) {
//       setSelectedIds([clickedId]);
//     }
//   };

//   const handleTransformEnd = (e) => {
//     const id = e.target.id();
//     const node = e.target;
//     const scaleX = node.scaleX();
//     const scaleY = node.scaleY();
//     node.scaleX(1);
//     node.scaleY(1);

//     setEllipses((prev) =>
//       prev.map((el) =>
//         el.id === id
//           ? {
//               ...el,
//               x: node.x(),
//               y: node.y(),
//               radiusX: el.radiusX * scaleX,
//               radiusY: el.radiusY * scaleY,
//               rotation: node.rotation(),
//             }
//           : el
//       )
//     );
//   };

//   return (
//     <Stage
//       width={window.innerWidth}
//       height={window.innerHeight}
//       onClick={handleStageClick}
//       style={{ backgroundColor: "#f4f4f4" }}
//     >
//       <Layer>
//         {ellipses.map((el) => (
//           <Ellipse
//             key={el.id}
//             id={el.id}
//             x={el.x}
//             y={el.y}
//             radiusX={el.radiusX}
//             radiusY={el.radiusY}
//             fill={el.fill}
//             name={el.name}
//             rotation={el.rotation}
//             draggable
//             ref={(node) => node && ellipseRefs.current.set(el.id, node)}
//             onTransformEnd={handleTransformEnd}
//           />
//         ))}

//         {/* ✅ Transformer with only left, right, and rotation handles */}
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             // Prevent ellipse from collapsing too small
//             if (newBox.width < 10 || newBox.height < 10) {
//               return oldBox;
//             }
//             return newBox;
//           }}
//         />
//       </Layer>
//     </Stage>
//   );
// };

// export default EllipseApp;











import { Stage, Layer, Ellipse, Transformer } from "react-konva";
import { useState, useEffect, useRef } from "react";

const initialEllipse = [
  {
    x: window.innerWidth / 2,   // Center horizontally
    y: window.innerHeight / 2,  // Center vertically
    radiusX: 60,                // Smaller horizontal radius
    radiusY: 120,               // Larger vertical radius for convex shape
    fillLinearGradientStartPoint: { x: -60, y: 0 },
    fillLinearGradientEndPoint: { x: 60, y: 0 },
    fillLinearGradientColorStops: [
      0, "#a2c2f2",   // light blue edge
      0.5, "#d6e8ff", // brighter center
      1, "#a2c2f2",   // light blue edge
    ],
    id: "convexLens",
    name: "ellipse",
    rotation: 0,
  },
];

const EllipseApp = () => {
  const [ellipses, setEllipses] = useState(initialEllipse);
  const [selectedIds, setSelectedIds] = useState([]);
  const transformerRef = useRef();
  const ellipseRefs = useRef(new Map());

  useEffect(() => {
    if (selectedIds.length && transformerRef.current) {
      const nodes = selectedIds
        .map((id) => ellipseRefs.current.get(id))
        .filter(Boolean);
      transformerRef.current.nodes(nodes);
      transformerRef.current.getLayer().batchDraw();
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [selectedIds]);

  const handleStageClick = (e) => {
    if (e.target === e.target.getStage()) {
      setSelectedIds([]);
      return;
    }
    if (!e.target.hasName("ellipse")) return;

    const clickedId = e.target.id();
    const isSelected = selectedIds.includes(clickedId);
    if (!isSelected) {
      setSelectedIds([clickedId]);
    }
  };

  const handleTransformEnd = (e) => {
    const id = e.target.id();
    const node = e.target;
    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);

    setEllipses((prev) =>
      prev.map((el) =>
        el.id === id
          ? {
              ...el,
              x: node.x(),
              y: node.y(),
              radiusX: el.radiusX * scaleX,
              radiusY: el.radiusY * scaleY,
              rotation: node.rotation(),
            }
          : el
      )
    );
  };

  return (
    <Stage
      width={window.innerWidth}
      height={window.innerHeight}
      onClick={handleStageClick}
      style={{ backgroundColor: "#f4f4f4" }}
    >
      <Layer>
        {ellipses.map((el) => (
          <Ellipse
            key={el.id}
            id={el.id}
            x={el.x}
            y={el.y}
            radiusX={el.radiusX}
            radiusY={el.radiusY}
            fillLinearGradientStartPoint={el.fillLinearGradientStartPoint}
            fillLinearGradientEndPoint={el.fillLinearGradientEndPoint}
            fillLinearGradientColorStops={el.fillLinearGradientColorStops}
            name={el.name}
            rotation={el.rotation}
            draggable
            ref={(node) => node && ellipseRefs.current.set(el.id, node)}
            onTransformEnd={handleTransformEnd}
            shadowBlur={10}
            shadowColor="#9bbcf0"
            opacity={0.8}
          />
        ))}

        <Transformer
          ref={transformerRef}
          rotateEnabled={true}
          enabledAnchors={["middle-left", "middle-right"]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 10 || newBox.height < 10) {
              return oldBox;
            }
            return newBox;
          }}
        />
      </Layer>
    </Stage>
  );
};

export default EllipseApp;
