// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const shapeRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([shapeRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   return (
//     <>
//       <Ellipse
//         onClick={onSelect}
//         ref={shapeRef}
//         {...shapeProps}
//         fillLinearGradientStartPoint={{ x: -shapeProps.radiusX, y: 0 }}
//         fillLinearGradientEndPoint={{ x: shapeProps.radiusX, y: 0 }}
//         fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//         shadowBlur={10}
//         shadowColor="#9bbcf0"
//         opacity={0.8}
//         draggable
//         onDragEnd={(e) => {
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           });
//         }}
//         onTransformEnd={(e) => {
//           const node = shapeRef.current;
//           const scaleX = node.scaleX();
//           const scaleY = node.scaleY();
//           node.scaleX(1);
//           node.scaleY(1);

//           onChange({
//             ...shapeProps,
//             x: node.x(),
//             y: node.y(),
//             rotation: node.rotation(),
//             radiusX: Math.max(10, shapeProps.radiusX * scaleX),
//             radiusY: Math.max(10, shapeProps.radiusY * scaleY),
//           });
//         }}
//       />
//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10 || newBox.height < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;







// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const shapeRef = useRef();
//   const transformerRef = useRef();

//   // Apply transformer if selected
//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([shapeRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   // -------------------------------
//   // Geometry for tangent & normal
//   // -------------------------------
//   const cx = shapeProps.x;
//   const cy = shapeProps.y;
//   const rx = shapeProps.radiusX;
//   const ry = shapeProps.radiusY;

//   // Pick a point on the left arc (e.g., 210°)
//   const angle = (210 * Math.PI) / 180;
//   const px = cx + rx * Math.cos(angle);
//   const py = cy + ry * Math.sin(angle);

//   // slope of tangent:  -(ry² * (x - cx)) / (rx² * (y - cy))
//   const mt = -((ry * ry) * (px - cx)) / ((rx * rx) * (py - cy));
//   const mn = -1 / mt; // slope of normal (perpendicular)

//   // line lengths
//   const len = 80;

//   // tangent direction vector
//   const dxT = len / Math.sqrt(1 + mt * mt);
//   const dyT = mt * dxT;

//   // normal direction vector
//   const dxN = len / Math.sqrt(1 + mn * mn);
//   const dyN = mn * dxN;

//   return (
//     <>
//       {/* Main Elliptical Lens */}
//       <Ellipse
//         onClick={onSelect}
//         ref={shapeRef}
//         {...shapeProps}
//         fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//         fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//         fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//         shadowBlur={10}
//         shadowColor="#9bbcf0"
//         opacity={0.85}
//         draggable
//         onDragEnd={(e) => {
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           });
//         }}
//         onTransformEnd={() => {
//           const node = shapeRef.current;
//           const scaleX = node.scaleX();
//           const scaleY = node.scaleY();
//           node.scaleX(1);
//           node.scaleY(1);
//           onChange({
//             ...shapeProps,
//             x: node.x(),
//             y: node.y(),
//             rotation: node.rotation(),
//             radiusX: Math.max(10, shapeProps.radiusX * scaleX),
//             radiusY: Math.max(10, shapeProps.radiusY * scaleY),
//           });
//         }}
//       />

//       {/* Point on the left arc */}
//       <Circle x={px} y={py} radius={4} fill="black" />

//       {/* Tangent (red line) */}
//       <Line
//         points={[px - dxT, py - dyT, px + dxT, py + dyT]}
//         stroke="red"
//         strokeWidth={2}
//       />

//       {/* Normal (blue line) */}
//       <Line
//         points={[px - dxN, py - dyN, px + dxN, py + dyN]}
//         stroke="blue"
//         strokeWidth={2}
//       />

//       {/* Transformer for resizing */}
//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10 || newBox.height < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;











// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const shapeRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([shapeRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   const cx = shapeProps.x;
//   const cy = shapeProps.y;
//   const rx = shapeProps.radiusX;
//   const ry = shapeProps.radiusY;
//   const rotation = (shapeProps.rotation || 0) * (Math.PI / 180); // Convert to radians

//   // Local coordinates (before rotation)
//   const localAngle = (210 * Math.PI) / 180; // point on left arc
//   let pxLocal = rx * Math.cos(localAngle);
//   let pyLocal = ry * Math.sin(localAngle);

//   // Tangent slope (ellipse formula)
//   const mt = -((ry * ry) * (pxLocal)) / ((rx * rx) * (pyLocal));
//   const mn = -1 / mt;

//   const len = 80;

//   // Tangent direction (unrotated)
//   const dxT = len / Math.sqrt(1 + mt * mt);
//   const dyT = mt * dxT;

//   // Normal direction (unrotated)
//   const dxN = len / Math.sqrt(1 + mn * mn);
//   const dyN = mn * dxN;

//   // Refracted ray (20° above normal)
//   const refractAngle = (10 * Math.PI) / 180;
//   const normLen = Math.sqrt(dxN * dxN + dyN * dyN);
//   const ux = dxN / normLen;
//   const uy = dyN / normLen;

//   // Rotate the normal vector by +20° (UPPER SIDE)
//   const uxRot = ux * Math.cos(-refractAngle) - uy * Math.sin(-refractAngle);
//   const uyRot = ux * Math.sin(-refractAngle) + uy * Math.cos(-refractAngle);

//   const rayLen = 100;
//   const rxLocal = pxLocal + rayLen * uxRot;
//   const ryLocal = pyLocal + rayLen * uyRot;

//   // ---------------------------
//   // Apply lens rotation to everything
//   // ---------------------------
//   const rotatePoint = (x, y) => {
//     return {
//       x: cx + x * Math.cos(rotation) - y * Math.sin(rotation),
//       y: cy + x * Math.sin(rotation) + y * Math.cos(rotation),
//     };
//   };

//   const P = rotatePoint(pxLocal, pyLocal);
//   const T1 = rotatePoint(pxLocal - dxT, pyLocal - dyT);
//   const T2 = rotatePoint(pxLocal + dxT, pyLocal + dyT);
//   const N1 = rotatePoint(pxLocal - dxN, pyLocal - dyN);
//   const N2 = rotatePoint(pxLocal + dxN, pyLocal + dyN);
//   const R2 = rotatePoint(rxLocal, ryLocal);

//   return (
//     <>
//       {/* Main Lens */}
//       <Ellipse
//         onClick={onSelect}
//         ref={shapeRef}
//         {...shapeProps}
//         fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//         fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//         fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//         shadowBlur={10}
//         shadowColor="#9bbcf0"
//         opacity={0.85}
//         draggable
//         onDragEnd={(e) =>
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           })
//         }
//         onTransformEnd={() => {
//           const node = shapeRef.current;
//           const scaleX = node.scaleX();
//           const scaleY = node.scaleY();
//           node.scaleX(1);
//           node.scaleY(1);
//           onChange({
//             ...shapeProps,
//             x: node.x(),
//             y: node.y(),
//             rotation: node.rotation(),
//             radiusX: Math.max(10, shapeProps.radiusX * scaleX),
//             radiusY: Math.max(10, shapeProps.radiusY * scaleY),
//           });
//         }}
//       />

//       {/* Point on arc */}
//       <Circle x={P.x} y={P.y} radius={4} fill="black" />

//       {/* Tangent */}
//       <Line points={[T1.x, T1.y, T2.x, T2.y]} stroke="red" strokeWidth={2} />

//       {/* Normal */}
//       <Line points={[N1.x, N1.y, N2.x, N2.y]} stroke="blue" strokeWidth={2} />

//       {/* 20° refracted ray (upper side) */}
//       <Line points={[P.x, P.y, R2.x, R2.y]} stroke="green" strokeWidth={2} lineCap="round" />

//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10 || newBox.height < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;

























// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const shapeRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([shapeRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   const cx = shapeProps.x;
//   const cy = shapeProps.y;
//   const rx = shapeProps.radiusX;
//   const ry = shapeProps.radiusY;
//   // rotation in radians
//   const rotation = ((shapeProps.rotation || 0) * Math.PI) / 180;

//   // --- pick local point on left arc (in ellipse local coords) ---
//   const localAngle = (210 * Math.PI) / 180; // you can change this to choose different point on left arc
//   const pxLocal = rx * Math.cos(localAngle);
//   const pyLocal = ry * Math.sin(localAngle);

//   // --- tangent / normal in local coords (unrotated ellipse) ---
//   // slope of tangent (dy/dx) using implicit differentiation:
//   // dy/dx = - (ry^2 * x) / (rx^2 * y)
//   // but we use direction vectors to avoid infinite slopes
//   // tangent direction vector (tx, ty) proportional to (rx^2 * -y, ry^2 * x)
//   // normal direction vector (nx, ny) proportional to (x / rx^2, y / ry^2) but we'll compute via earlier method
//   // We'll compute normal via mn = -1/mt similarly but convert to a vector.

//   // compute tangent slope mt, guard against division by zero
//   const mt =
//     Math.abs(pyLocal) > 1e-8
//       ? -((ry * ry) * pxLocal) / ((rx * rx) * pyLocal)
//       : (pxLocal >= 0 ? 1e8 : -1e8); // large slope to avoid zero division

//   // normal slope
//   const mn = -1 / mt;

//   // compute a normal direction vector (dxN, dyN) in local coords (not necessarily unit)
//   const dxN = 1; // choose dx=1 and dy=mn*dx for slope mn
//   const dyN = mn * dxN;

//   // normalize normal direction to unit vector
//   const nLen = Math.hypot(dxN, dyN);
//   const ux = dxN / nLen;
//   const uy = dyN / nLen;

//   // rotate normal by desired angle to get the ray direction (upper side)
//   const angleDeg = 10; // requested angle from normal in degrees
//   const angleRad = (angleDeg * Math.PI) / 180;
//   // upper side: rotate by -angleRad (counterclockwise from normal in previous code we used -)
//   const cosA = Math.cos(-angleRad);
//   const sinA = Math.sin(-angleRad);
//   const vx = ux * cosA - uy * sinA;
//   const vy = ux * sinA + uy * cosA;

//   // parametric line: L(t) = (pxLocal, pyLocal) + t * (vx, vy), t >= 0
//   // Solve for intersection with ellipse: (x(t)^2)/rx^2 + (y(t)^2)/ry^2 = 1

//   // Quadratic coefficients:
//   // a = (vx^2)/rx^2 + (vy^2)/ry^2
//   // b = 2*(pxLocal*vx/rx^2 + pyLocal*vy/ry^2)
//   // c = (pxLocal^2)/rx^2 + (pyLocal^2)/ry^2 - 1

//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b =
//     2 *
//     ((pxLocal * vx) / (rx * rx) + (pyLocal * vy) / (ry * ry));
//   const c =
//     (pxLocal * pxLocal) / (rx * rx) +
//     (pyLocal * pyLocal) / (ry * ry) -
//     1;

//   // solve quadratic a t^2 + b t + c = 0
//   let tIntersection = null;
//   const EPS = 1e-8;
//   if (Math.abs(a) < EPS) {
//     // linear case (shouldn't normally happen), t = -c/b
//     if (Math.abs(b) > EPS) {
//       const t = -c / b;
//       if (t > 1e-6) tIntersection = t;
//     }
//   } else {
//     const disc = b * b - 4 * a * c;
//     if (disc >= 0) {
//       const sqrtD = Math.sqrt(disc);
//       const t1 = (-b - sqrtD) / (2 * a);
//       const t2 = (-b + sqrtD) / (2 * a);
//       const candidates = [t1, t2].filter((t) => t > 1e-6); // positive roots only
//       if (candidates.length > 0) {
//         // choose smallest positive root (first intersection in forward direction)
//         tIntersection = Math.min(...candidates);
//       }
//     }
//   }

//   // If no valid intersection, clamp to rayLen fallback
//   const rayLenFallback = 200;
//   let qxLocal, qyLocal;
//   if (tIntersection != null) {
//     qxLocal = pxLocal + tIntersection * vx;
//     qyLocal = pyLocal + tIntersection * vy;
//   } else {
//     // fallback: just extend ray a bit
//     qxLocal = pxLocal + rayLenFallback * vx;
//     qyLocal = pyLocal + rayLenFallback * vy;
//   }

//   // helper: rotate local point by ellipse rotation and translate to world coords
//   const rotateLocalToWorld = (lx, ly) => {
//     return {
//       x: cx + lx * Math.cos(rotation) - ly * Math.sin(rotation),
//       y: cy + lx * Math.sin(rotation) + ly * Math.cos(rotation),
//     };
//   };

//   const P = rotateLocalToWorld(pxLocal, pyLocal);
//   const Q = rotateLocalToWorld(qxLocal, qyLocal);

//   // also compute tangent & normal lines for visualization (in world coords)
//   const lenVis = 100;
//   // tangent direction local vector (use perpendicular to normal: t = (-uy, ux))
//   const txLocal = -uy;
//   const tyLocal = ux;
//   const T1 = rotateLocalToWorld(pxLocal - txLocal * lenVis, pyLocal - tyLocal * lenVis);
//   const T2 = rotateLocalToWorld(pxLocal + txLocal * lenVis, pyLocal + tyLocal * lenVis);
//   const N1 = rotateLocalToWorld(pxLocal - ux * lenVis, pyLocal - uy * lenVis);
//   const N2 = rotateLocalToWorld(pxLocal + ux * lenVis, pyLocal + uy * lenVis);

//   return (
//     <>
//       {/* Main Lens */}
//       <Ellipse
//         onClick={onSelect}
//         ref={shapeRef}
//         {...shapeProps}
//         fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//         fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//         fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//         shadowBlur={10}
//         shadowColor="#9bbcf0"
//         opacity={0.85}
//         draggable
//         onDragEnd={(e) =>
//           onChange({
//             ...shapeProps,
//             x: e.target.x(),
//             y: e.target.y(),
//           })
//         }
//         onTransformEnd={() => {
//           const node = shapeRef.current;
//           const scaleX = node.scaleX();
//           const scaleY = node.scaleY();
//           node.scaleX(1);
//           node.scaleY(1);
//           onChange({
//             ...shapeProps,
//             x: node.x(),
//             y: node.y(),
//             rotation: node.rotation(),
//             radiusX: Math.max(10, shapeProps.radiusX * scaleX),
//             radiusY: Math.max(10, shapeProps.radiusY * scaleY),
//           });
//         }}
//       />

//       {/* point on left arc */}
//       <Circle x={P.x} y={P.y} radius={4} fill="black" />

//       {/* tangent */}
//       <Line points={[T1.x, T1.y, T2.x, T2.y]} stroke="red" strokeWidth={2} />

//       {/* normal */}
//       <Line points={[N1.x, N1.y, N2.x, N2.y]} stroke="blue" strokeWidth={2} />

//       {/* green ray from left arc (P) to computed intersection on right arc (Q) */}
//       <Line points={[P.x, P.y, Q.x, Q.y]} stroke="green" strokeWidth={2} lineCap="round" />

//       {/* optionally show the intersection point */}
//       <Circle x={Q.x} y={Q.y} radius={3} fill="green" />

//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10 || newBox.height < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;



// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle, Group } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([groupRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   const { x, y, radiusX, radiusY, rotation = 0 } = shapeProps;

//   // --- calculate geometry in local coordinates ---
//   const rx = radiusX;
//   const ry = radiusY;

//   // point on left arc
//   const localAngle = (210 * Math.PI) / 180;
//   const pxLocal = rx * Math.cos(localAngle);
//   const pyLocal = ry * Math.sin(localAngle);

//   // slope of tangent
//   const mt =
//     Math.abs(pyLocal) > 1e-8
//       ? -((ry * ry) * pxLocal) / ((rx * rx) * pyLocal)
//       : (pxLocal >= 0 ? 1e8 : -1e8);

//   const mn = -1 / mt;

//   // unit normal vector
//   const dxN = 1;
//   const dyN = mn;
//   const nLen = Math.hypot(dxN, dyN);
//   const ux = dxN / nLen;
//   const uy = dyN / nLen;

//   // rotate normal by -angle to get ray direction (upper side)
//   const angleDeg = 10;
//   const angleRad = (angleDeg * Math.PI) / 180;
//   const cosA = Math.cos(-angleRad);
//   const sinA = Math.sin(-angleRad);
//   const vx = ux * cosA - uy * sinA;
//   const vy = ux * sinA + uy * cosA;

//   // solve intersection with ellipse
//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((pxLocal * vx) / (rx * rx) + (pyLocal * vy) / (ry * ry));
//   const c = (pxLocal * pxLocal) / (rx * rx) + (pyLocal * pyLocal) / (ry * ry) - 1;

//   let tIntersection = null;
//   const EPS = 1e-8;
//   if (Math.abs(a) < EPS) {
//     if (Math.abs(b) > EPS) {
//       const t = -c / b;
//       if (t > 1e-6) tIntersection = t;
//     }
//   } else {
//     const disc = b * b - 4 * a * c;
//     if (disc >= 0) {
//       const sqrtD = Math.sqrt(disc);
//       const t1 = (-b - sqrtD) / (2 * a);
//       const t2 = (-b + sqrtD) / (2 * a);
//       const candidates = [t1, t2].filter((t) => t > 1e-6);
//       if (candidates.length > 0) {
//         tIntersection = Math.min(...candidates);
//       }
//     }
//   }

//   const rayLenFallback = 200;
//   const qxLocal =
//     tIntersection != null ? pxLocal + tIntersection * vx : pxLocal + rayLenFallback * vx;
//   const qyLocal =
//     tIntersection != null ? pyLocal + tIntersection * vy : pyLocal + rayLenFallback * vy;

//   const P = { x: pxLocal, y: pyLocal };
//   const Q = { x: qxLocal, y: qyLocal };
//   const lenVis = 100;
//   const txLocal = -uy;
//   const tyLocal = ux;
//   const T1 = { x: pxLocal - txLocal * lenVis, y: pyLocal - tyLocal * lenVis };
//   const T2 = { x: pxLocal + txLocal * lenVis, y: pyLocal + tyLocal * lenVis };
//   const N1 = { x: pxLocal - ux * lenVis, y: pyLocal - uy * lenVis };
//   const N2 = { x: pxLocal + ux * lenVis, y: pyLocal + uy * lenVis };

//   return (
//     <>
//       <Group
//         ref={groupRef}
//         x={x}
//         y={y}
//         rotation={rotation}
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
//           const scaleX = node.scaleX();
//           const newRadiusX = Math.max(10, rx * scaleX);
//           node.scaleX(1);
//           node.scaleY(1);
//           onChange({
//             ...shapeProps,
//             radiusX: newRadiusX,
//             rotation: node.rotation(),
//             x: node.x(),
//             y: node.y(),
//           });
//         }}
//       >
//         {/* Lens */}
//         <Ellipse
//           radiusX={rx}
//           radiusY={ry}
//           fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//           fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//           fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//           shadowBlur={10}
//           shadowColor="#9bbcf0"
//           opacity={0.85}
//         />

//         {/* Tangent (red), Normal (blue), Ray (green) */}
//         <Line points={[T1.x, T1.y, T2.x, T2.y]} stroke="red" strokeWidth={2} />
//         <Line points={[N1.x, N1.y, N2.x, N2.y]} stroke="blue" strokeWidth={2} />
//         <Line points={[P.x, P.y, Q.x, Q.y]} stroke="green" strokeWidth={2} />

//         {/* Points */}
//         <Circle x={P.x} y={P.y} radius={4} fill="black" />
//         <Circle x={Q.x} y={Q.y} radius={3} fill="green" />
//       </Group>

//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;










// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle, Group } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected) {
//       transformerRef.current.nodes([groupRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   const { x, y, radiusX, radiusY, rotation = 0 } = shapeProps;
//   const rx = radiusX;
//   const ry = radiusY;

//   // Point on left arc
//   const localAngle = (210 * Math.PI) / 180;
//   const pxLocal = rx * Math.cos(localAngle);
//   const pyLocal = ry * Math.sin(localAngle);

//   // Tangent slope
//   const mt =
//     Math.abs(pyLocal) > 1e-8
//       ? -((ry * ry) * pxLocal) / ((rx * rx) * pyLocal)
//       : (pxLocal >= 0 ? 1e8 : -1e8);

//   // Normal slope and unit vector
//   const mn = -1 / mt;
//   const dxN = 1;
//   const dyN = mn;
//   const nLen = Math.hypot(dxN, dyN);
//   const ux = dxN / nLen;
//   const uy = dyN / nLen;

//   // Rotate normal by +20° upward (for refracted ray)
//   const refractAngle = (20 * Math.PI) / 180;
//   const cosA = Math.cos(-refractAngle);
//   const sinA = Math.sin(-refractAngle);
//   const vx = ux * cosA - uy * sinA;
//   const vy = ux * sinA + uy * cosA;

//   // Intersection of ray with ellipse (right surface)
//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((pxLocal * vx) / (rx * rx) + (pyLocal * vy) / (ry * ry));
//   const c = (pxLocal * pxLocal) / (rx * rx) + (pyLocal * pyLocal) / (ry * ry) - 1;

//   let tIntersection = null;
//   const EPS = 1e-8;
//   if (Math.abs(a) < EPS) {
//     if (Math.abs(b) > EPS) {
//       const t = -c / b;
//       if (t > 1e-6) tIntersection = t;
//     }
//   } else {
//     const disc = b * b - 4 * a * c;
//     if (disc >= 0) {
//       const sqrtD = Math.sqrt(disc);
//       const t1 = (-b - sqrtD) / (2 * a);
//       const t2 = (-b + sqrtD) / (2 * a);
//       const candidates = [t1, t2].filter((t) => t > 1e-6);
//       if (candidates.length > 0) tIntersection = Math.min(...candidates);
//     }
//   }

//   const rayLenFallback = 200;
//   const qxLocal =
//     tIntersection != null ? pxLocal + tIntersection * vx : pxLocal + rayLenFallback * vx;
//   const qyLocal =
//     tIntersection != null ? pyLocal + tIntersection * vy : pyLocal + rayLenFallback * vy;

//   const P = { x: pxLocal, y: pyLocal };
//   const Q = { x: qxLocal, y: qyLocal };

//   return (
//     <>
//       <Group
//         ref={groupRef}
//         x={x}
//         y={y}
//         rotation={rotation}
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
//           const scaleX = node.scaleX();
//           node.scaleX(1);
//           node.scaleY(1);
//           onChange({
//             ...shapeProps,
//             radiusX: Math.max(10, rx * scaleX),
//             rotation: node.rotation(),
//             x: node.x(),
//             y: node.y(),
//           });
//         }}
//       >
//         {/* Main Lens */}
//         <Ellipse
//           radiusX={rx}
//           radiusY={ry}
//           fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//           fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//           fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//           shadowBlur={10}
//           shadowColor="#9bbcf0"
//           opacity={0.85}
//         />

//         {/* Green refracted ray only */}
//         <Line
//           points={[P.x, P.y, Q.x, Q.y]}
//           stroke="green"
//           strokeWidth={2.5}
//           lineCap="round"
//         />

//         {/* Start and End Points */}
//         <Circle x={P.x} y={P.y} radius={4} fill="black" />
//         <Circle x={Q.x} y={Q.y} radius={3} fill="green" />
//       </Group>

//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10) return oldBox;
//             return newBox;
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;






// import React, { useEffect, useRef } from "react";
// import { Ellipse, Transformer, Line, Circle, Group } from "react-konva";

// const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
//   const groupRef = useRef();
//   const transformerRef = useRef();

//   useEffect(() => {
//     if (isSelected && transformerRef.current) {
//       transformerRef.current.nodes([groupRef.current]);
//       transformerRef.current.getLayer().batchDraw();
//     }
//   }, [isSelected]);

//   const { x, y, radiusX, radiusY, rotation = 0 } = shapeProps;
//   const rx = radiusX;
//   const ry = radiusY;

//   // ---- Geometry calculation (green refracted ray) ----
//   const localAngle = (210 * Math.PI) / 180;
//   const pxLocal = rx * Math.cos(localAngle);
//   const pyLocal = ry * Math.sin(localAngle);

//   const mt =
//     Math.abs(pyLocal) > 1e-8
//       ? -((ry * ry) * pxLocal) / ((rx * rx) * pyLocal)
//       : (pxLocal >= 0 ? 1e8 : -1e8);

//   const mn = -1 / mt;
//   const dxN = 1;
//   const dyN = mn;
//   const nLen = Math.hypot(dxN, dyN);
//   const ux = dxN / nLen;
//   const uy = dyN / nLen;

//   const refractAngle = (20 * Math.PI) / 180; // rotate 20° upward
//   const cosA = Math.cos(-refractAngle);
//   const sinA = Math.sin(-refractAngle);
//   const vx = ux * cosA - uy * sinA;
//   const vy = ux * sinA + uy * cosA;

//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((pxLocal * vx) / (rx * rx) + (pyLocal * vy) / (ry * ry));
//   const c = (pxLocal * pxLocal) / (rx * rx) + (pyLocal * pyLocal) / (ry * ry) - 1;

//   let tIntersection = null;
//   const EPS = 1e-8;
//   if (Math.abs(a) < EPS) {
//     if (Math.abs(b) > EPS) {
//       const t = -c / b;
//       if (t > 1e-6) tIntersection = t;
//     }
//   } else {
//     const disc = b * b - 4 * a * c;
//     if (disc >= 0) {
//       const sqrtD = Math.sqrt(disc);
//       const t1 = (-b - sqrtD) / (2 * a);
//       const t2 = (-b + sqrtD) / (2 * a);
//       const candidates = [t1, t2].filter((t) => t > 1e-6);
//       if (candidates.length > 0) tIntersection = Math.min(...candidates);
//     }
//   }

//   const rayLenFallback = 200;
//   const qxLocal =
//     tIntersection != null ? pxLocal + tIntersection * vx : pxLocal + rayLenFallback * vx;
//   const qyLocal =
//     tIntersection != null ? pyLocal + tIntersection * vy : pyLocal + rayLenFallback * vy;

//   const P = { x: pxLocal, y: pyLocal };
//   const Q = { x: qxLocal, y: qyLocal };

//   // ---- Main render ----
//   return (
//     <>
//       <Group
//         ref={groupRef}
//         x={x}
//         y={y}
//         rotation={rotation}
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
//           const scaleX = node.scaleX();
//           const scaleY = node.scaleY();

//           // Reset scaling to prevent drift
//           node.scaleX(1);
//           node.scaleY(1);

//           onChange({
//             ...shapeProps,
//             radiusX: Math.max(10, rx * scaleX),
//             radiusY: Math.max(10, ry * scaleY),
//             rotation: node.rotation(),
//             x: node.x(),
//             y: node.y(),
//           });
//         }}
//       >
//         {/* Lens Body */}
//         <Ellipse
//           radiusX={rx}
//           radiusY={ry}
//           fillLinearGradientStartPoint={{ x: -rx, y: 0 }}
//           fillLinearGradientEndPoint={{ x: rx, y: 0 }}
//           fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
//           shadowBlur={10}
//           shadowColor="#9bbcf0"
//           opacity={0.85}
//         />

//         {/* Refracted Ray */}
//         <Line
//           points={[P.x, P.y, Q.x, Q.y]}
//           stroke="green"
//           strokeWidth={2.5}
//           lineCap="round"
//         />

//         {/* Points */}
//         <Circle x={P.x} y={P.y} radius={4} fill="black" />
//         <Circle x={Q.x} y={Q.y} radius={3} fill="green" />
//       </Group>

//       {/* Transformer — stays aligned now */}
//       {isSelected && (
//         <Transformer
//           ref={transformerRef}
//           rotateEnabled={true}
//           enabledAnchors={["middle-left", "middle-right"]}
//           boundBoxFunc={(oldBox, newBox) => {
//             if (newBox.width < 10) return oldBox;
//             return newBox;
//           }}
//           keepRatio={false}
//           centeredScaling={false}
//         />
//       )}
//     </>
//   );
// };

// export default ConvexLens;







import React, { useEffect, useRef } from "react";
import { Group, Ellipse, Transformer } from "react-konva";

const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
  const groupRef = useRef();
  const transformerRef = useRef();
  const { x, y, radiusX, radiusY, rotation = 0 } = shapeProps;

  useEffect(() => {
    if (isSelected) {
      // Attach transformer to the group
      transformerRef.current.nodes([groupRef.current]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Group
        ref={groupRef}
        x={x}
        y={y}
        rotation={rotation}
        draggable
        onClick={onSelect}
        onDragEnd={(e) =>
          onChange({
            ...shapeProps,
            x: e.target.x(),
            y: e.target.y(),
          })
        }
        onTransformEnd={() => {
          const node = groupRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          node.scaleX(1);
          node.scaleY(1);

          onChange({
            ...shapeProps,
            radiusX: Math.max(10, radiusX * scaleX),
            radiusY: Math.max(10, radiusY * scaleY),
            rotation: node.rotation(),
            x: node.x(),
            y: node.y(),
          });
        }}
      >
        <Ellipse
          radiusX={radiusX}
          radiusY={radiusY}
          fillLinearGradientStartPoint={{ x: -radiusX, y: 0 }}
          fillLinearGradientEndPoint={{ x: radiusX, y: 0 }}
          fillLinearGradientColorStops={[
            0,
            "#a2c2f2",
            0.5,
            "#d6e8ff",
            1,
            "#a2c2f2",
          ]}
          shadowBlur={10}
          shadowColor="#9bbcf0"
          opacity={0.85}
        />
      </Group>

      {/* Transformer (only shows when selected) */}
      {isSelected && (
        <Transformer
          ref={transformerRef}
          rotateEnabled={true}
          enabledAnchors={["middle-left", "middle-right"]}
          anchorSize={8}
          borderStroke="red"
          borderDash={[4, 4]}
          boundBoxFunc={(oldBox, newBox) => {
            // prevent ellipse from shrinking too much
            if (newBox.width < 20 || newBox.height < 10) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
};

export default ConvexLens;
