// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";

// export default function UserDashboard() {
//   const divStyle = {
//     height: "100%",
//     padding: "10px",
//     border: "2px dashed #aaaaaa",
//     position: "relative",
//     boxSizing: "border-box",
//   };

//   const img1Style = {
//     width: "100px",
//     height: "auto",
//     cursor: "move",
//     position: "absolute",
//     userSelect: "none",
//   };

//   const alphaStyle = {
//     display: "none",
//     position: "absolute",
//     width: "100px",
//     height: "auto",
//     cursor: "move",
//     userSelect: "none",
//   };

//   function dragstartHandler(ev) {
//     ev.dataTransfer.setData("text", ev.target.id);
//   }

//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }

//   function dropHandler(ev) {
//     ev.preventDefault();
//     const data = ev.dataTransfer.getData("text");
//     if (data !== "img1") return;

//     const img = document.getElementById("alpha");
//     const container = ev.currentTarget;

//     img.style.display = "block";
//     img.style.position = "absolute";
//     container.appendChild(img);
//     img.draggable = false;

//     const rect = container.getBoundingClientRect();
//     const imgW = img.offsetWidth;
//     const imgH = img.offsetHeight;

//     const left = ev.clientX - rect.left - imgW / 2;
//     const top = ev.clientY - rect.top - imgH / 2;

//     img.style.left = left + "px";
//     img.style.top = top + "px";

//     makeDraggableInsideDiv(img, container);
//   }

//   function makeDraggableInsideDiv(el, container) {
//     let offsetX,
//       offsetY,
//       isDown = false;

//     el.onmousedown = function (e) {
//       isDown = true;
//       offsetX = e.offsetX;
//       offsetY = e.offsetY;
//     };

//     document.onmouseup = function () {
//       isDown = false;
//     };

//     document.onmousemove = function (e) {
//       if (!isDown) return;

//       const rect = container.getBoundingClientRect();
//       const x = e.clientX - rect.left - offsetX;
//       const y = e.clientY - rect.top - offsetY;

//       el.style.left =
//         Math.min(Math.max(0, x), rect.width - el.offsetWidth) + "px";
//       el.style.top =
//         Math.min(Math.max(0, y), rect.height - el.offsetHeight) + "px";
//     };
//   }

//   return (

//       <Box sx={{ flexGrow: 1 }}>
//         <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//           <Toolbar>
//             <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
//               Opti-Sim
//             </Typography>
//             <Button color="inherit">Login</Button>
//           </Toolbar>
//         </AppBar>

//         <Grid
//           container
//           spacing={2}
//           sx={{ margin: "8px", height: "calc(100vh - 80px)" }}
//         >
//           <Grid size={2.5} sx={{ border: "4px solid black", height: "100%" }}>
//             <div style={divStyle}>
//               <img
//                 id="img1"
//                 src="./c-laser1.png"
//                 draggable
//                 onDragStart={dragstartHandler}
//                 width="100"
//                 style={img1Style}
//               />
//               <br/>
//               <br/>
//               <br/>
//               <br/>
//               <br/>
//                <img
//                 id="img1"
//                 src="./b-lens2.png"
//                 draggable
//                 onDragStart={dragstartHandler}
//                 width="100"
//                 style={img1Style}
//               />
//             </div>
//           </Grid>

//           <Grid size={9.5} sx={{ border: "5px solid black", height: "100%" }}>
//             <div
//               id="div1"
//               onDrop={dropHandler}
//               onDragOver={dragoverHandler}
//               style={divStyle}
//             ></div>
//           </Grid>
//         </Grid>
//         <img
//         id="alpha"
//         src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8="
//         style={alphaStyle}
//       />
//       </Box>

//   );
// }

// import React, { useState, useRef } from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";

// export default function UserDashboard() {
//   const [elements, setElements] = useState([]); // stores dropped items
//   const [dragging, setDragging] = useState(null); // currently dragged image
//   const dropAreaRef = useRef(null);

//   const divStyle = {
//     height: "100%",
//     padding: "10px",
//     border: "2px dashed #aaaaaa",
//     position: "relative",
//     boxSizing: "border-box",
//     overflow: "hidden",
//   };

//   const img1Style = {
//     width: "100px",
//     height: "auto",
//     cursor: "move",
//     userSelect: "none",
//   };

//   function dragstartHandler(ev, src) {
//     ev.dataTransfer.setData("src", src);
//   }

//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }

//   function dropHandler(ev) {
//     ev.preventDefault();
//     const src = ev.dataTransfer.getData("src");
//     if (!src) return;

//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = ev.clientX - rect.left - 50;
//     const y = ev.clientY - rect.top - 50;

//     setElements((prev) => [
//       ...prev,
//       { id: Date.now(), src, x, y },
//     ]);
//   }

//   function handleMouseDown(id, e) {
//     e.stopPropagation();
//     setDragging({
//       id,
//       offsetX: e.nativeEvent.offsetX,
//       offsetY: e.nativeEvent.offsetY,
//     });
//   }

//   function handleMouseUp() {
//     setDragging(null);
//   }

//   function handleMouseMove(e) {
//     if (!dragging) return;
//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left - dragging.offsetX;
//     const y = e.clientY - rect.top - dragging.offsetY;

//     setElements((prev) =>
//       prev.map((el) => {
//         if (el.id !== dragging.id) return el;

//         // Find the real image size dynamically
//         const img = document.getElementById(`el-${el.id}`);
//         const imgW = img?.offsetWidth || 100;
//         const imgH = img?.offsetHeight || 100;

//         return {
//           ...el,
//           x: Math.min(Math.max(0, x), rect.width - imgW),
//           y: Math.min(Math.max(0, y), rect.height - imgH),
//         };
//       })
//     );
//   }

//   return (
//     <Box sx={{ flexGrow: 1 }} onMouseUp={handleMouseUp} onMouseMove={handleMouseMove}>
//       <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>
//         {/* Left toolbox */}
//         <Grid item size={2.5} sx={{ border: "4px solid black", height: "100%" }}>
//           <div style={divStyle}>
//             <img
//               src="/c-laser1.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "/c-laser1.png")}
//               style={img1Style}
//               alt="Laser"
//             />
//             <br />
//             <br />
//             <img
//               src="/b-lens2.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "/b-lens2.png")}
//               style={img1Style}
//               alt="Lens"
//             />
//           </div>
//         </Grid>

//         {/* Right drop area */}
//         <Grid item size={9.5} sx={{ border: "5px solid black", height: "100%" }}>
//           <div
//             ref={dropAreaRef}
//             onDrop={dropHandler}
//             onDragOver={dragoverHandler}
//             style={divStyle}
//           >
//             {elements.map((el) => (
//               <img
//                 key={el.id}
//                 id={`el-${el.id}`} // 👈 unique ID for each image
//                 src={el.src}
//                 alt="Dropped element"
//                 draggable={false}
//                 style={{
//                   position: "absolute",
//                   left: el.x,
//                   top: el.y,
//                   width: "100px",
//                   cursor: "move",
//                   userSelect: "none",
//                 }}
//                 onMouseDown={(e) => handleMouseDown(el.id, e)}
//               />
//             ))}
//           </div>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }

// import React, { useState, useRef } from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";
// import { Stage, Layer } from "react-konva";

// import ConvexLens from "./ConvexLens";
// import Laser from "./Laser";

// export default function UserDashboard() {
//   const [elements, setElements] = useState([]); // stores dropped items
//   const [dragging, setDragging] = useState(null); // currently dragged image
//   const dropAreaRef = useRef(null);

//   const divStyle = {
//     height: "100%",
//     padding: "10px",
//     border: "2px dashed #aaaaaa",
//     position: "relative",
//     boxSizing: "border-box",
//     overflow: "hidden",
//   };

//   const img1Style = {
//     width: "50px",
//     height: "80px",
//     cursor: "move",
//     userSelect: "none",
//   };

//   const [selectedId, setSelectedId] = useState(null);

//   const [lensProps, setLensProps] = useState({
//     x: window.innerWidth / 2,
//     y: window.innerHeight / 2,
//     radiusX: 60,
//     radiusY: 120,
//     rotation: 0,
//   });

//   const [laserProps, setLaserProps] = useState({
//     x: 100,
//     y: window.innerHeight / 2 - 50,
//     width: 50,
//     height: 25,
//   });

//   function dragstartHandler(ev, type) {
//     ev.dataTransfer.setData("type", type);
//   }

//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }

//   function dropHandler(ev) {
//     ev.preventDefault();
//     const type = ev.dataTransfer.getData("type");
//     if (!type) return;

//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = ev.clientX - rect.left - 50;
//     const y = ev.clientY - rect.top - 50;

//     // Give each element its own independent props
//     const newElement =
//       type === "laser"
//         ? {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             width: 50,
//             height: 25,
//             rotation: 0,
//           }
//         : {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             radiusX: 60,
//             radiusY: 120,
//             rotation: 0,
//           };

//     setElements((prev) => [...prev, newElement]);
//   }

//   function handleMouseDown(id, e) {
//     e.stopPropagation();
//     setDragging({
//       id,
//       offsetX: e.nativeEvent.offsetX,
//       offsetY: e.nativeEvent.offsetY,
//     });
//   }

//   function handleMouseUp() {
//     setDragging(null);
//   }

//   function handleMouseMove(e) {
//     if (!dragging) return;
//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left - dragging.offsetX;
//     const y = e.clientY - rect.top - dragging.offsetY;

//     setElements((prev) =>
//       prev.map((el) => {
//         if (el.id !== dragging.id) return el;

//         // Find the real image size dynamically
//         const img = document.getElementById(`el-${el.id}`);
//         const imgW = img?.offsetWidth || 100;
//         const imgH = img?.offsetHeight || 100;

//         return {
//           ...el,
//           x: Math.min(Math.max(0, x), rect.width - imgW),
//           y: Math.min(Math.max(0, y), rect.height - imgH),
//         };
//       })
//     );
//   }

//   return (
//     <Box
//       sx={{ flexGrow: 1 }}
//       onMouseUp={handleMouseUp}
//       onMouseMove={handleMouseMove}
//     >
//       <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid
//         container
//         spacing={2}
//         sx={{ margin: "8px", height: "calc(100vh - 80px)" }}
//       >
//         {/* Left toolbox */}
//         <Grid
//           item
//           size={1.5}
//           sx={{ border: "4px solid black", height: "100%" }}
//         >
//           <div style={divStyle}>
//             <img
//               src="/c-laser1.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "laser")}
//               style={img1Style}
//               alt="Laser"
//             />
//             <br />
//             <br />
//             <img
//               src="/b-lens2.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "lens")}
//               style={img1Style}
//               alt="Lens"
//             />
//           </div>
//         </Grid>

//         {/* Right drop area */}
//         <Grid
//           item
//           size={10.5}
//           sx={{ border: "5px solid black", height: "100%" }}
//         >
//           <div
//             ref={dropAreaRef}
//             onDrop={dropHandler}
//             onDragOver={dragoverHandler}
//             style={divStyle}
//           >
//             <Stage
//               width={window.innerWidth}
//               height={window.innerHeight}
//               onMouseDown={(e) => {
//                 if (e.target === e.target.getStage()) {
//                   setSelectedId(null);
//                 }
//               }}
//             >
//               <Layer>
//                 {elements.map((el) => {
//                   switch (el.type) {
//                     case "laser":
//                       return (
//                         <Laser
//                           key={el.id}
//                           shapeProps={el}
//                           isSelected={selectedId === el.id}
//                           onSelect={() => setSelectedId(el.id)}
//                           onChange={(newAttrs) => {
//                             setElements((prev) =>
//                               prev.map((item) =>
//                                 item.id === el.id
//                                   ? { ...item, ...newAttrs }
//                                   : item
//                               )
//                             );
//                           }}
//                         />
//                       );
//                     case "lens":
//                       return (
//                         <ConvexLens
//                           key={el.id}
//                           shapeProps={el}
//                           isSelected={selectedId === el.id}
//                           onSelect={() => setSelectedId(el.id)}
//                           onChange={(newAttrs) => {
//                             setElements((prev) =>
//                               prev.map((item) =>
//                                 item.id === el.id
//                                   ? { ...item, ...newAttrs }
//                                   : item
//                               )
//                             );
//                           }}
//                         />
//                       );
//                     default:
//                       return null;
//                   }
//                 })}
//               </Layer>
//             </Stage>
//           </div>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }


















// import React, { useState, useRef } from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";
// import { Stage, Layer } from "react-konva";

// import ConvexLens from "./ConvexLens";
// import Laser from "./Laser";

// /**
//  * Helper: compute first (smallest positive) intersection t of parametric line
//  * L(t) = P + t * V  (world coords)
//  * with rotated ellipse centered at (cx,cy) with radii (rx,ry) and rotation rotDeg.
//  *
//  * Returns { t, point: {x,y} } or null if no positive intersection.
//  */
// function intersectLineWithEllipse(P, V, ellipse) {
//   const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;

//   // Convert rotation to radians and build rotation matrix to ellipse-local coords:
//   const theta = (-rotation * Math.PI) / 180; // rotate points by -rotation to ellipse-local
//   const cosT = Math.cos(theta);
//   const sinT = Math.sin(theta);

//   // Transform P_local = R(-theta) * (P - C)
//   const dx = P.x - cx;
//   const dy = P.y - cy;
//   const px = dx * cosT - dy * sinT;
//   const py = dx * sinT + dy * cosT;

//   // Transform V_local = R(-theta) * V
//   const vx = V.x * cosT - V.y * sinT;
//   const vy = V.x * sinT + V.y * cosT;

//   // Quadratic coefficients for intersection in local coords:
//   // a t^2 + b t + c = 0 from (px + t vx)^2/rx^2 + (py + t vy)^2/ry^2 = 1
//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((px * vx) / (rx * rx) + (py * vy) / (ry * ry));
//   const c = (px * px) / (rx * rx) + (py * py) / (ry * ry) - 1;

//   const EPS = 1e-9;
//   if (Math.abs(a) < EPS) {
//     // linear case: a ≈ 0 -> t = -c / b
//     if (Math.abs(b) < EPS) return null;
//     const t = -c / b;
//     if (t > 1e-8) {
//       const ixLocalX = px + t * vx;
//       const iyLocalY = py + t * vy;
//       // map back to world
//       const ixWorldX = cx + ixLocalX * Math.cos(-theta) - iyLocalY * Math.sin(-theta);
//       const iyWorldY = cy + ixLocalX * Math.sin(-theta) + iyLocalY * Math.cos(-theta);
//       return { t, point: { x: ixWorldX, y: iyWorldY } };
//     }
//     return null;
//   }

//   const disc = b * b - 4 * a * c;
//   if (disc < 0) return null;

//   const sqrtD = Math.sqrt(disc);
//   const t1 = (-b - sqrtD) / (2 * a);
//   const t2 = (-b + sqrtD) / (2 * a);

//   // Choose smallest positive root (forward ray)
//   const candidates = [t1, t2].filter((t) => t > 1e-8).sort((a, b) => a - b);
//   if (candidates.length === 0) return null;

//   const t = candidates[0];

//   // intersection in local coords
//   const ixLocalX = px + t * vx;
//   const iyLocalY = py + t * vy;

//   // convert back to world coords (rotate by +rotation, since earlier we used -rotation)
//   const thetaBack = -theta; // = +rotation in radians
//   const ixWorldX = cx + ixLocalX * Math.cos(thetaBack) - iyLocalY * Math.sin(thetaBack);
//   const iyWorldY = cy + ixLocalX * Math.sin(thetaBack) + iyLocalY * Math.cos(thetaBack);

//   return { t, point: { x: ixWorldX, y: iyWorldY } };
// }

// export default function UserDashboard() {
//   const [elements, setElements] = useState([]); // stores dropped items
//   const dropAreaRef = useRef(null);

//   const divStyle = {
//     height: "100%",
//     padding: "10px",
//     border: "2px dashed #aaaaaa",
//     position: "relative",
//     boxSizing: "border-box",
//     overflow: "hidden",
//   };

//   const img1Style = {
//     width: "50px",
//     height: "80px",
//     cursor: "move",
//     userSelect: "none",
//   };

//   const [selectedId, setSelectedId] = useState(null);

//   function dragstartHandler(ev, type) {
//     ev.dataTransfer.setData("type", type);
//   }

//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }

//   function dropHandler(ev) {
//     ev.preventDefault();
//     const type = ev.dataTransfer.getData("type");
//     if (!type) return;

//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = ev.clientX - rect.left - 50;
//     const y = ev.clientY - rect.top - 50;

//     const newElement =
//       type === "laser"
//         ? {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             rotation: 0,
//             // optional: laser-specific settings
//             offsetFront: 50, // where the ray starts relative to group center (to the right)
//           }
//         : {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             radiusX: 60,
//             radiusY: 120,
//             rotation: 0,
//           };

//     setElements((prev) => [...prev, newElement]);
//   }

//   // Build quick list of lenses for intersection tests
//   const lenses = elements.filter((el) => el.type === "lens");

//   // For each laser element, compute the first intersection point (if any) with any lens.
//   // If multiple lenses intersect, pick the intersection with smallest positive t (closest).
//   function computeLaserIntersection(laser) {
//     // Laser group position and rotation (deg)
//     const startGroupX = laser.x;
//     const startGroupY = laser.y;
//     const rotDeg = (laser.rotation || 0);
//     const rotRad = (rotDeg * Math.PI) / 180;

//     // local offset where the ray begins inside the group's local coordinates (to the right)
//     const offsetX = laser.offsetFront ?? 50; // default 50
//     const offsetY = 0;

//     // compute start point in world coords: rotate local offset by group rotation and translate
//     const startX = startGroupX + Math.cos(rotRad) * offsetX - Math.sin(rotRad) * offsetY;
//     const startY = startGroupY + Math.sin(rotRad) * offsetX + Math.cos(rotRad) * offsetY;

//     // direction vector normalized (points to the right in group's local space)
//     let vx = Math.cos(rotRad);
//     let vy = Math.sin(rotRad);

//     // We will test intersection with every lens, compute the smallest positive t in world paramization
//     let best = null; // { t, point, lensId }

//     for (const lens of lenses) {
//       // call intersection helper: we need P (start), V (direction) in world coords and lens object
//       const P = { x: startX, y: startY };
//       const V = { x: vx, y: vy };
//       const result = intersectLineWithEllipse(P, V, {
//         x: lens.x,
//         y: lens.y,
//         radiusX: lens.radiusX,
//         radiusY: lens.radiusY,
//         rotation: lens.rotation || 0,
//       });

//       if (result && result.t > 1e-8) {
//         // In world parameterization, result.t is measured in units of the V vector length (here V normalized => t is distance)
//         if (!best || result.t < best.t) {
//           best = { ...result, lensId: lens.id ?? null };
//         }
//       }
//     }

//     // return computed values
//     if (best) {
//       return {
//         hit: true,
//         point: best.point,
//         distance: best.t,
//         lensId: best.lensId,
//         start: { x: startX, y: startY },
//       };
//     } else {
//       return {
//         hit: false,
//         point: null,
//         start: { x: startX, y: startY },
//       };
//     }
//   }

//   return (
//     <Box sx={{ flexGrow: 1 }}>
//       <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>
//         {/* Left toolbox */}
//         <Grid item size={1.5} sx={{ border: "4px solid black", height: "100%" }}>
//           <div style={divStyle}>
//             <img
//               src="/c-laser1.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "laser")}
//               style={img1Style}
//               alt="Laser"
//             />
//             <br />
//             <br />
//             <img
//               src="/b-lens2.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "lens")}
//               style={img1Style}
//               alt="Lens"
//             />
//           </div>
//         </Grid>

//         {/* Right drop area */}
//         <Grid item size={10.5} sx={{ border: "5px solid black", height: "100%" }}>
//           <div
//             ref={dropAreaRef}
//             onDrop={dropHandler}
//             onDragOver={dragoverHandler}
//             style={divStyle}
//           >
//             <Stage
//               width={window.innerWidth}
//               height={window.innerHeight}
//               onMouseDown={(e) => {
//                 if (e.target === e.target.getStage()) {
//                   setSelectedId(null);
//                 }
//               }}
//             >
//               <Layer>
//                 {elements.map((el) => {
//                   switch (el.type) {
//                     case "laser": {
//                       // compute intersection for this laser with all lenses
//                       const inter = computeLaserIntersection(el);
//                       return (
//                         <Laser
//                           key={el.id}
//                           shapeProps={el}
//                           endPoint={inter.hit ? inter.point : null}
//                           isSelected={selectedId === el.id}
//                           onSelect={() => setSelectedId(el.id)}
//                           onChange={(newAttrs) => {
//                             setElements((prev) =>
//                               prev.map((item) => (item.id === el.id ? { ...item, ...newAttrs } : item))
//                             );
//                           }}
//                         />
//                       );
//                     }
//                     case "lens":
//                       return (
//                         <ConvexLens
//                           key={el.id}
//                           shapeProps={el}
//                           isSelected={selectedId === el.id}
//                           onSelect={() => setSelectedId(el.id)}
//                           onChange={(newAttrs) => {
//                             setElements((prev) =>
//                               prev.map((item) => (item.id === el.id ? { ...item, ...newAttrs } : item))
//                             );
//                           }}
//                         />
//                       );
//                     default:
//                       return null;
//                   }
//                 })}
//               </Layer>
//             </Stage>
//           </div>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }













// import React, { useState, useRef } from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";
// import { Stage, Layer } from "react-konva";

// import ConvexLens from "./ConvexLens";
// import Laser from "./Laser";

// /* ---------- Utility: intersection helper (same as before) ---------- */
// function intersectLineWithEllipse(P, V, ellipse) {
//   const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
//   const theta = (-rotation * Math.PI) / 180;
//   const cosT = Math.cos(theta);
//   const sinT = Math.sin(theta);

//   const dx = P.x - cx;
//   const dy = P.y - cy;
//   const px = dx * cosT - dy * sinT;
//   const py = dx * sinT + dy * cosT;

//   const vx = V.x * cosT - V.y * sinT;
//   const vy = V.x * sinT + V.y * cosT;

//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((px * vx) / (rx * rx) + (py * vy) / (ry * ry));
//   const c = (px * px) / (rx * rx) + (py * py) / (ry * ry) - 1;

//   const EPS = 1e-9;
//   if (Math.abs(a) < EPS) {
//     if (Math.abs(b) < EPS) return null;
//     const t = -c / b;
//     if (t > 1e-8) {
//       const ixLocalX = px + t * vx;
//       const iyLocalY = py + t * vy;
//       const ixWorldX = cx + ixLocalX * Math.cos(-theta) - iyLocalY * Math.sin(-theta);
//       const iyWorldY = cy + ixLocalX * Math.sin(-theta) + iyLocalY * Math.cos(-theta);
//       return { t, point: { x: ixWorldX, y: iyWorldY } };
//     }
//     return null;
//   }

//   const disc = b * b - 4 * a * c;
//   if (disc < 0) return null;
//   const sqrtD = Math.sqrt(disc);
//   const t1 = (-b - sqrtD) / (2 * a);
//   const t2 = (-b + sqrtD) / (2 * a);
//   const candidates = [t1, t2].filter((t) => t > 1e-8).sort((a, b) => a - b);
//   if (candidates.length === 0) return null;

//   const t = candidates[0];
//   const ixLocalX = px + t * vx;
//   const iyLocalY = py + t * vy;
//   const thetaBack = -theta;
//   const ixWorldX = cx + ixLocalX * Math.cos(thetaBack) - iyLocalY * Math.sin(thetaBack);
//   const iyWorldY = cy + ixLocalX * Math.sin(thetaBack) + iyLocalY * Math.cos(thetaBack);

//   return { t, point: { x: ixWorldX, y: iyWorldY } };
// }

// /* ---------- Utility: normal at ellipse surface (world coords, normalized) ---------- */
// function normalAtPointOnEllipse(worldPt, ellipse) {
//   const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
//   const theta = (-rotation * Math.PI) / 180;
//   const cosT = Math.cos(theta);
//   const sinT = Math.sin(theta);

//   // world -> local
//   const dx = worldPt.x - cx;
//   const dy = worldPt.y - cy;
//   const lx = dx * cosT - dy * sinT;
//   const ly = dx * sinT + dy * cosT;

//   // normal in local coords (gradient of implicit function)
//   let nxLocal = lx / (rx * rx);
//   let nyLocal = ly / (ry * ry);

//   // rotate normal back to world (by +rotation)
//   const thetaBack = -theta;
//   const nxWorld = nxLocal * Math.cos(thetaBack) - nyLocal * Math.sin(thetaBack);
//   const nyWorld = nxLocal * Math.sin(thetaBack) + nyLocal * Math.cos(thetaBack);

//   const len = Math.hypot(nxWorld, nyWorld);
//   if (len === 0) return { x: 0, y: 0 };
//   return { x: nxWorld / len, y: nyWorld / len };
// }

// /* ---------- Utility: refract vector using Snell's law (i and n must be normalized).
//    Returns refracted vector (normalized) or null if total internal reflection.
//    i : incident direction (pointing toward surface)
//    n : surface normal (pointing outward from surface)
//    n1: refractive index incident side
//    n2: refractive index transmitted side
// ---------- */
// function refractVector(i, n, n1, n2) {
//   const eta = n1 / n2;
//   // cos(theta_i) = -dot(n, i) (assuming n points outward)
//   const cosi = - (n.x * i.x + n.y * i.y);
//   const k = 1 - eta * eta * (1 - cosi * cosi);
//   if (k < 0) return null; // total internal reflection
//   const factor = eta;
//   const tx = factor * i.x + (eta * cosi - Math.sqrt(k)) * n.x;
//   const ty = factor * i.y + (eta * cosi - Math.sqrt(k)) * n.y;
//   const len = Math.hypot(tx, ty);
//   if (len === 0) return null;
//   return { x: tx / len, y: ty / len };
// }

// /* ---------- Simulate full refraction through one ellipse ---------- */
// function simulateRefractionForLaser(laser, lenses, nAir = 1.0, nGlass = 1.5) {
//   // laser group world pos and rotation
//   const rotRad = ((laser.rotation || 0) * Math.PI) / 180;

//   // starting point of beam (front of laser image)
//   const offsetFront = laser.offsetFront ?? 50;
//   const startX = laser.x + Math.cos(rotRad) * offsetFront;
//   const startY = laser.y + Math.sin(rotRad) * offsetFront;

//   // incident direction (unit)
//   const V = { x: Math.cos(rotRad), y: Math.sin(rotRad) };
//   const P0 = { x: startX, y: startY };

//   // find closest lens intersection among all lenses
//   let bestHit = null;
//   for (const lens of lenses) {
//     const res = intersectLineWithEllipse(P0, V, {
//       x: lens.x,
//       y: lens.y,
//       radiusX: lens.radiusX,
//       radiusY: lens.radiusY,
//       rotation: lens.rotation || 0,
//     });
//     if (res && res.t > 1e-8) {
//       if (!bestHit || res.t < bestHit.t) {
//         bestHit = { ...res, lens };
//       }
//     }
//   }

//   const farLen = 3000;
//   if (!bestHit) {
//     // no lens hit: draw long red ray only
//     return {
//       incident: { start: P0, end: { x: P0.x + V.x * farLen, y: P0.y + V.y * farLen } },
//       inside: null,
//       emergent: null,
//     };
//   }

//   // entry point
//   const P1 = bestHit.point;

//   // normal at entry (pointing outward)
//   let n1 = normalAtPointOnEllipse(P1, bestHit.lens);
//   // ensure normal is oriented against incident direction:
//   if (n1.x * V.x + n1.y * V.y > 0) {
//     // normal points roughly in same direction as incident; flip it
//     n1 = { x: -n1.x, y: -n1.y };
//   }

//   // refract air -> glass
//   const vin = refractVector(V, n1, nAir, nGlass);
//   if (!vin) {
//     // (shouldn't normally happen entering denser medium) draw incident only to P1
//     return {
//       incident: { start: P0, end: P1 },
//       inside: null,
//       emergent: null,
//     };
//   }

//   // find exit point: trace from P1 along vin
//   // small offset to avoid hitting same point
//   const eps = 1e-4;
//   const P1offset = { x: P1.x + vin.x * eps, y: P1.y + vin.y * eps };

//   // intersect with same lens (should return exit)
//   const exitRes = intersectLineWithEllipse(P1offset, vin, {
//     x: bestHit.lens.x,
//     y: bestHit.lens.y,
//     radiusX: bestHit.lens.radiusX,
//     radiusY: bestHit.lens.radiusY,
//     rotation: bestHit.lens.rotation || 0,
//   });

//   if (!exitRes) {
//     // no exit found (shouldn't happen) — draw inside to far
//     return {
//       incident: { start: P0, end: P1 },
//       inside: { start: P1, end: { x: P1.x + vin.x * farLen, y: P1.y + vin.y * farLen } },
//       emergent: null,
//     };
//   }

//   const P2 = exitRes.point;

//   // normal at exit point (pointing outward)
//   let n2 = normalAtPointOnEllipse(P2, bestHit.lens);
//   // Ensure normal points opposite to vin (i.e. outward)
//   if (n2.x * vin.x + n2.y * vin.y > 0) {
//     n2 = { x: -n2.x, y: -n2.y };
//   }

//   // refract glass -> air
//   const vout = refractVector(vin, n2, nGlass, nAir);
//   if (!vout) {
//     // total internal reflection — do not produce emergent ray
//     return {
//       incident: { start: P0, end: P1 },
//       inside: { start: P1, end: P2 },
//       emergent: null,
//     };
//   }

//   // emergent segment: from P2 to far along vout
//   const emergentEnd = { x: P2.x + vout.x * farLen, y: P2.y + vout.y * farLen };

//   return {
//     incident: { start: P0, end: P1 },
//     inside: { start: P1, end: P2 },
//     emergent: { start: P2, end: emergentEnd },
//   };
// }

// /* ------------------ Main component ------------------ */
// export default function UserDashboard() {
//   const [elements, setElements] = useState([]);
//   const dropAreaRef = useRef(null);

//   const divStyle = {
//     height: "100%",
//     padding: "10px",
//     border: "2px dashed #aaaaaa",
//     position: "relative",
//     boxSizing: "border-box",
//     overflow: "hidden",
//   };

//   const img1Style = {
//     width: "50px",
//     height: "80px",
//     cursor: "move",
//     userSelect: "none",
//   };

//   const [selectedId, setSelectedId] = useState(null);

//   function dragstartHandler(ev, type) {
//     ev.dataTransfer.setData("type", type);
//   }
//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }
//   function dropHandler(ev) {
//     ev.preventDefault();
//     const type = ev.dataTransfer.getData("type");
//     if (!type) return;
//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = ev.clientX - rect.left - 50;
//     const y = ev.clientY - rect.top - 50;
//     const newElement =
//       type === "laser"
//         ? {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             rotation: 0,
//             offsetFront: 50,
//           }
//         : {
//             id: Date.now(),
//             type,
//             x,
//             y,
//             radiusX: 60,
//             radiusY: 120,
//             rotation: 0,
//           };
//     setElements((prev) => [...prev, newElement]);
//   }

//   const lenses = elements.filter((e) => e.type === "lens");

//   return (
//     <Box sx={{ flexGrow: 1 }}>
//       <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>
//         <Grid item size={1.5} sx={{ border: "4px solid black", height: "100%" }}>
//           <div style={divStyle}>
//             <img src="/c-laser1.png" draggable onDragStart={(e) => dragstartHandler(e, "laser")} style={img1Style} alt="Laser" />
//             <br />
//             <br />
//             <img src="/b-lens2.png" draggable onDragStart={(e) => dragstartHandler(e, "lens")} style={img1Style} alt="Lens" />
//           </div>
//         </Grid>

//         <Grid item size={10.5} sx={{ border: "5px solid black", height: "100%" }}>
//           <div ref={dropAreaRef} onDrop={dropHandler} onDragOver={dragoverHandler} style={divStyle}>
//             <Stage width={window.innerWidth} height={window.innerHeight} onMouseDown={(e) => { if (e.target === e.target.getStage()) setSelectedId(null); }}>
//               <Layer>
//                 {elements.map((el) => {
//                   if (el.type === "laser") {
//                     const segments = simulateRefractionForLaser(el, lenses, 1.0, 1.5);
//                     return (
//                       <Laser
//                         key={el.id}
//                         shapeProps={el}
//                         segments={segments}
//                         isSelected={selectedId === el.id}
//                         onSelect={() => setSelectedId(el.id)}
//                         onChange={(newAttrs) => setElements((prev) => prev.map((it) => (it.id === el.id ? { ...it, ...newAttrs } : it)))}
//                       />
//                     );
//                   }
//                   if (el.type === "lens") {
//                     return (
//                       <ConvexLens
//                         key={el.id}
//                         shapeProps={el}
//                         isSelected={selectedId === el.id}
//                         onSelect={() => setSelectedId(el.id)}
//                         onChange={(newAttrs) => setElements((prev) => prev.map((it) => (it.id === el.id ? { ...it, ...newAttrs } : it)))}
//                       />
//                     );
//                   }
//                   return null;
//                 })}
//               </Layer>
//             </Stage>
//           </div>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }












// import React, { useState, useRef } from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";
// import { Stage, Layer } from "react-konva";

// import ConvexLens from "./ConvexLens";
// import Laser from "./Laser";

// /* ---------- Utility functions ---------- */
// function intersectLineWithEllipse(P, V, ellipse) {
//   const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
//   const theta = (-rotation * Math.PI) / 180;
//   const cosT = Math.cos(theta);
//   const sinT = Math.sin(theta);

//   const dx = P.x - cx;
//   const dy = P.y - cy;
//   const px = dx * cosT - dy * sinT;
//   const py = dx * sinT + dy * cosT;

//   const vx = V.x * cosT - V.y * sinT;
//   const vy = V.x * sinT + V.y * cosT;

//   const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
//   const b = 2 * ((px * vx) / (rx * rx) + (py * vy) / (ry * ry));
//   const c = (px * px) / (rx * rx) + (py * py) / (ry * ry) - 1;

//   const disc = b * b - 4 * a * c;
//   if (disc < 0) return null;
//   const sqrtD = Math.sqrt(disc);
//   const t1 = (-b - sqrtD) / (2 * a);
//   const t2 = (-b + sqrtD) / (2 * a);
//   const candidates = [t1, t2].filter((t) => t > 1e-8).sort((a, b) => a - b);
//   if (candidates.length === 0) return null;

//   const t = candidates[0];
//   const ixLocalX = px + t * vx;
//   const iyLocalY = py + t * vy;
//   const ixWorldX = cx + ixLocalX * Math.cos(-theta) - iyLocalY * Math.sin(-theta);
//   const iyWorldY = cy + ixLocalX * Math.sin(-theta) + iyLocalY * Math.cos(-theta);

//   return { t, point: { x: ixWorldX, y: iyWorldY } };
// }

// function normalAtPointOnEllipse(worldPt, ellipse) {
//   const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
//   const theta = (-rotation * Math.PI) / 180;
//   const cosT = Math.cos(theta);
//   const sinT = Math.sin(theta);

//   const dx = worldPt.x - cx;
//   const dy = worldPt.y - cy;
//   const lx = dx * cosT - dy * sinT;
//   const ly = dx * sinT + dy * cosT;

//   let nxLocal = lx / (rx * rx);
//   let nyLocal = ly / (ry * ry);

//   const nxWorld = nxLocal * Math.cos(-theta) - nyLocal * Math.sin(-theta);
//   const nyWorld = nxLocal * Math.sin(-theta) + nyLocal * Math.cos(-theta);

//   const len = Math.hypot(nxWorld, nyWorld);
//   return { x: nxWorld / len, y: nyWorld / len };
// }

// function refractVector(i, n, n1, n2) {
//   const eta = n1 / n2;
//   const cosi = -(n.x * i.x + n.y * i.y);
//   const k = 1 - eta * eta * (1 - cosi * cosi);
//   if (k < 0) return null;
//   const tx = eta * i.x + (eta * cosi - Math.sqrt(k)) * n.x;
//   const ty = eta * i.y + (eta * cosi - Math.sqrt(k)) * n.y;
//   const len = Math.hypot(tx, ty);
//   return { x: tx / len, y: ty / len };
// }

// function simulateRefractionForLaser(laser, lenses, nAir = 1.0, nGlass = 1.5) {
//   const rotRad = ((laser.rotation || 0) * Math.PI) / 180;
//   const offsetFront = laser.offsetFront ?? 50;
//   const startX = laser.x + Math.cos(rotRad) * offsetFront;
//   const startY = laser.y + Math.sin(rotRad) * offsetFront;
//   const V = { x: Math.cos(rotRad), y: Math.sin(rotRad) };
//   const P0 = { x: startX, y: startY };

//   let bestHit = null;
//   for (const lens of lenses) {
//     const res = intersectLineWithEllipse(P0, V, lens);
//     if (res && res.t > 1e-8) {
//       if (!bestHit || res.t < bestHit.t) bestHit = { ...res, lens };
//     }
//   }

//   const farLen = 3000;
//   if (!bestHit)
//     return {
//       incident: { start: P0, end: { x: P0.x + V.x * farLen, y: P0.y + V.y * farLen } },
//       inside: null,
//       emergent: null,
//     };

//   const P1 = bestHit.point;
//   let n1 = normalAtPointOnEllipse(P1, bestHit.lens);
//   if (n1.x * V.x + n1.y * V.y > 0) n1 = { x: -n1.x, y: -n1.y };

//   const vin = refractVector(V, n1, nAir, nGlass);
//   if (!vin)
//     return { incident: { start: P0, end: P1 }, inside: null, emergent: null };

//   const eps = 1e-4;
//   const P1offset = { x: P1.x + vin.x * eps, y: P1.y + vin.y * eps };
//   const exitRes = intersectLineWithEllipse(P1offset, vin, bestHit.lens);
//   if (!exitRes)
//     return {
//       incident: { start: P0, end: P1 },
//       inside: { start: P1, end: { x: P1.x + vin.x * farLen, y: P1.y + vin.y * farLen } },
//       emergent: null,
//     };

//   const P2 = exitRes.point;
//   let n2 = normalAtPointOnEllipse(P2, bestHit.lens);
//   if (n2.x * vin.x + n2.y * vin.y > 0) n2 = { x: -n2.x, y: -n2.y };
//   const vout = refractVector(vin, n2, nGlass, nAir);
//   if (!vout)
//     return { incident: { start: P0, end: P1 }, inside: { start: P1, end: P2 }, emergent: null };

//   return {
//     incident: { start: P0, end: P1 },
//     inside: { start: P1, end: P2 },
//     emergent: { start: P2, end: { x: P2.x + vout.x * farLen, y: P2.y + vout.y * farLen } },
//   };
// }

// /* ------------------ Main Component ------------------ */
// export default function UserDashboard() {
//   const [elements, setElements] = useState([]);
//   const dropAreaRef = useRef(null);
//   const [selectedId, setSelectedId] = useState(null);

//   function dragstartHandler(ev, type) {
//     ev.dataTransfer.setData("type", type);
//   }
//   function dragoverHandler(ev) {
//     ev.preventDefault();
//   }
//   function dropHandler(ev) {
//     ev.preventDefault();
//     const type = ev.dataTransfer.getData("type");
//     if (!type) return;
//     const rect = dropAreaRef.current.getBoundingClientRect();
//     const x = ev.clientX - rect.left - 50;
//     const y = ev.clientY - rect.top - 50;

//     const newEl =
//       type === "laser"
//         ? { id: Date.now(), type, x, y, rotation: 0, offsetFront: 50 }
//         : { id: Date.now(), type, x, y, radiusX: 60, radiusY: 120, rotation: 0 };

//     setElements((prev) => [...prev, newEl]);
//   }

//   const lenses = elements.filter((e) => e.type === "convex");

//   return (
//     <Box sx={{ flexGrow: 1 }}>
//       <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>
//         {/* Sidebar */}
//         <Grid item size={1.5} sx={{ border: "4px solid black", height: "100%" }}>
//           <div
//             style={{
//               height: "100%",
//               padding: "10px",
//               border: "2px dashed #aaaaaa",
//               position: "relative",
//             }}
//           >
//             <img
//               src="/c-laser1.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "laser")}
//               style={{ width: "50px", height: "80px", cursor: "move" }}
//               alt="Laser"
//             />
//             <br />
//             <br />
//             <img
//               src="/b-lens2.png"
//               draggable
//               onDragStart={(e) => dragstartHandler(e, "convex")}
//               style={{ width: "50px", height: "80px", cursor: "move" }}
//               alt="Convex Lens"
//             />
//           </div>
//         </Grid>

//         {/* Canvas Area */}
//         <Grid item size={10.5} sx={{ border: "5px solid black", height: "100%" }}>
//           <div
//             ref={dropAreaRef}
//             onDrop={dropHandler}
//             onDragOver={dragoverHandler}
//             style={{
//               height: "100%",
//               border: "2px dashed #aaaaaa",
//               position: "relative",
//               overflow: "hidden",
//             }}
//           >
//             <Stage
//               width={window.innerWidth}
//               height={window.innerHeight}
//               onMouseDown={(e) => {
//                 if (e.target === e.target.getStage()) setSelectedId(null);
//               }}
//             >
//               <Layer>
//                 {elements.map((el) => {
//                   if (el.type === "laser") {
//                     const segments = simulateRefractionForLaser(el, lenses);
//                     return (
//                       <Laser
//                         key={el.id}
//                         shapeProps={el}
//                         segments={segments}
//                         isSelected={selectedId === el.id}
//                         onSelect={() => setSelectedId(el.id)}
//                         onChange={(newAttrs) =>
//                           setElements((prev) =>
//                             prev.map((it) =>
//                               it.id === el.id ? { ...it, ...newAttrs } : it
//                             )
//                           )
//                         }
//                       />
//                     );
//                   }
//                   if (el.type === "convex") {
//                     return (
//                       <ConvexLens
//                         key={el.id}
//                         shapeProps={el}
//                         isSelected={selectedId === el.id}
//                         onSelect={() => setSelectedId(el.id)}
//                         onChange={(newAttrs) =>
//                           setElements((prev) =>
//                             prev.map((it) =>
//                               it.id === el.id ? { ...it, ...newAttrs } : it
//                             )
//                           )
//                         }
//                       />
//                     );
//                   }
//                   return null;
//                 })}
//               </Layer>
//             </Stage>
//           </div>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }











// UserDashboard.js
import React, { useState, useRef } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { Stage, Layer } from "react-konva";

import ConvexLens from "./ConvexLens";
import Laser from "./Laser";

/* ---------- Utility functions ---------- */
function intersectLineWithEllipse(P, V, ellipse) {
  const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
  const theta = (-rotation * Math.PI) / 180;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const dx = P.x - cx;
  const dy = P.y - cy;
  const px = dx * cosT - dy * sinT;
  const py = dx * sinT + dy * cosT;

  const vx = V.x * cosT - V.y * sinT;
  const vy = V.x * sinT + V.y * cosT;

  const a = (vx * vx) / (rx * rx) + (vy * vy) / (ry * ry);
  const b = 2 * ((px * vx) / (rx * rx) + (py * vy) / (ry * ry));
  const c = (px * px) / (rx * rx) + (py * py) / (ry * ry) - 1;

  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const sqrtD = Math.sqrt(disc);
  const t1 = (-b - sqrtD) / (2 * a);
  const t2 = (-b + sqrtD) / (2 * a);
  const candidates = [t1, t2].filter((t) => t > 1e-8).sort((a, b) => a - b);
  if (candidates.length === 0) return null;

  const t = candidates[0];
  const ixLocalX = px + t * vx;
  const iyLocalY = py + t * vy;
  const ixWorldX = cx + ixLocalX * Math.cos(-theta) - iyLocalY * Math.sin(-theta);
  const iyWorldY = cy + ixLocalX * Math.sin(-theta) + iyLocalY * Math.cos(-theta);

  return { t, point: { x: ixWorldX, y: iyWorldY } };
}

function normalAtPointOnEllipse(worldPt, ellipse) {
  const { x: cx, y: cy, radiusX: rx, radiusY: ry, rotation = 0 } = ellipse;
  const theta = (-rotation * Math.PI) / 180;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const dx = worldPt.x - cx;
  const dy = worldPt.y - cy;
  const lx = dx * cosT - dy * sinT;
  const ly = dx * sinT + dy * cosT;

  let nxLocal = lx / (rx * rx);
  let nyLocal = ly / (ry * ry);

  const nxWorld = nxLocal * Math.cos(-theta) - nyLocal * Math.sin(-theta);
  const nyWorld = nxLocal * Math.sin(-theta) + nyLocal * Math.cos(-theta);

  const len = Math.hypot(nxWorld, nyWorld);
  return { x: nxWorld / len, y: nyWorld / len };
}

function refractVector(i, n, n1, n2) {
  const eta = n1 / n2;
  const cosi = -(n.x * i.x + n.y * i.y);
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null;
  const tx = eta * i.x + (eta * cosi - Math.sqrt(k)) * n.x;
  const ty = eta * i.y + (eta * cosi - Math.sqrt(k)) * n.y;
  const len = Math.hypot(tx, ty);
  return { x: tx / len, y: ty / len };
}

/* ---------- Multi-lens ray tracer ---------- */
function simulateMultiLensRefraction(laser, lenses, nAir = 1.0, nGlass = 1.5) {
  const segments = [];

  let rotRad = ((laser.rotation || 0) * Math.PI) / 180;
  const offsetFront = laser.offsetFront ?? 50;

  let P0 = {
    x: laser.x + Math.cos(rotRad) * offsetFront,
    y: laser.y + Math.sin(rotRad) * offsetFront,
  };
  let V = { x: Math.cos(rotRad), y: Math.sin(rotRad) };
  const farLen = 3000;
  const eps = 1e-4;
  const maxSteps = 30;

  // Holds a "pending" lens hit we already detected
  let pendingHit = null;

  for (let step = 0; step < maxSteps; step++) {
    let best = pendingHit;
    pendingHit = null;

    // If we don't have a pre-known hit, find next intersection normally
    if (!best) {
      for (const [idx, lens] of lenses.entries()) {
        const res = intersectLineWithEllipse(P0, V, lens);
        if (res && res.t > 1e-8) {
          if (!best || res.t < best.t) best = { ...res, lens, lensIndex: idx };
        }
      }
    }

    // No lens ahead → draw final long ray
    if (!best) {
      segments.push({
        kind: step === 0 ? "incident" : "emergent",
        start: { ...P0 },
        end: { x: P0.x + V.x * farLen, y: P0.y + V.y * farLen },
      });
      break;
    }

    // Entry point on lens
    const P1 = best.point;
    segments.push({
      kind: step === 0 ? "incident" : "emergent",
      start: { ...P0 },
      end: P1,
      lensIndex: best.lensIndex,
    });

    // Normal at entry
    let n1 = normalAtPointOnEllipse(P1, best.lens);
    if (n1.x * V.x + n1.y * V.y > 0) n1 = { x: -n1.x, y: -n1.y };

    // Refract into glass
    const vin = refractVector(V, n1, nAir, nGlass);
    if (!vin) break;

    // Exit point
    const P1in = { x: P1.x + vin.x * eps, y: P1.y + vin.y * eps };
    const exitRes = intersectLineWithEllipse(P1in, vin, best.lens);
    if (!exitRes) break;
    const P2 = exitRes.point;

    segments.push({
      kind: "inside",
      start: P1,
      end: P2,
      lensIndex: best.lensIndex,
    });

    // Normal at exit
    let n2 = normalAtPointOnEllipse(P2, best.lens);
    if (n2.x * vin.x + n2.y * vin.y > 0) n2 = { x: -n2.x, y: -n2.y };

    // Refract out to air
    const vout = refractVector(vin, n2, nGlass, nAir);
    if (!vout) break;

    // Check if this emergent hits another lens
    const emergentStart = { x: P2.x + vout.x * eps, y: P2.y + vout.y * eps };
    let nextHit = null;
    for (const [jdx, lens2] of lenses.entries()) {
      if (jdx === best.lensIndex) continue;
      const res2 = intersectLineWithEllipse(emergentStart, vout, lens2);
      if (res2 && res2.t > 1e-8) {
        if (!nextHit || res2.t < nextHit.t) nextHit = { ...res2, lens: lens2, lensIndex: jdx };
      }
    }

    if (nextHit) {
      // Draw truncated emergent to next lens
      segments.push({
        kind: "emergent",
        start: P2,
        end: nextHit.point,
        lensIndex: best.lensIndex,
      });
      // Continue from there next iteration
      P0 = { x: nextHit.point.x + vout.x * eps, y: nextHit.point.y + vout.y * eps };
      V = { ...vout };
      pendingHit = nextHit; // pass this hit into the next iteration
    } else {
      // No more lenses ahead
      const emergentEnd = { x: P2.x + vout.x * farLen, y: P2.y + vout.y * farLen };
      segments.push({
        kind: "emergent",
        start: P2,
        end: emergentEnd,
        lensIndex: best.lensIndex,
      });
      break;
    }
  }

  return segments;
}



/* ------------------ Main Component ------------------ */
export default function UserDashboard() {
  const [elements, setElements] = useState([]);
  const dropAreaRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);

  const dragstartHandler = (ev, type) => {
    ev.dataTransfer.setData("type", type);
  };

  const dragoverHandler = (ev) => ev.preventDefault();

  const dropHandler = (ev) => {
    ev.preventDefault();
    const type = ev.dataTransfer.getData("type");
    if (!type) return;
    const rect = dropAreaRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left - 50;
    const y = ev.clientY - rect.top - 50;
    const newEl =
      type === "laser"
        ? { id: Date.now(), type, x, y, rotation: 0, offsetFront: 50 }
        : { id: Date.now(), type, x, y, radiusX: 60, radiusY: 120, rotation: 0 };
    setElements((prev) => [...prev, newEl]);
  };

  const lenses = elements.filter((e) => e.type === "convex");
  const lasers = elements.filter((e) => e.type === "laser");

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" sx={{ backgroundColor: "black" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Opti-Sim
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>
        {/* Sidebar */}
        <Grid item size={1.5} sx={{ border: "4px solid black", height: "100%" }}>
          <div
            style={{
              height: "100%",
              padding: "10px",
              border: "2px dashed #aaaaaa",
              position: "relative",
            }}
          >
            <img
              src="/c-laser1.png"
              draggable
              onDragStart={(e) => dragstartHandler(e, "laser")}
              style={{ width: "50px", height: "80px", cursor: "move" }}
              alt="Laser"
            />
            <br />
            <br />
            <img
              src="/b-lens2.png"
              draggable
              onDragStart={(e) => dragstartHandler(e, "convex")}
              style={{ width: "50px", height: "80px", cursor: "move" }}
              alt="Convex Lens"
            />
          </div>
        </Grid>

        {/* Canvas Area */}
        <Grid item size={10.5} sx={{ border: "5px solid black", height: "100%" }}>
          <div
            ref={dropAreaRef}
            onDrop={dropHandler}
            onDragOver={dragoverHandler}
            style={{
              height: "100%",
              border: "2px dashed #aaaaaa",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Stage
              width={window.innerWidth}
              height={window.innerHeight}
              onMouseDown={(e) => {
                if (e.target === e.target.getStage()) setSelectedId(null);
              }}
            >
              {/* Layer 1: Lenses (below rays) */}
              <Layer>
                {lenses.map((el) => (
                  <ConvexLens
                    key={el.id}
                    shapeProps={el}
                    isSelected={selectedId === el.id}
                    onSelect={() => setSelectedId(el.id)}
                    onChange={(newAttrs) =>
                      setElements((prev) =>
                        prev.map((it) => (it.id === el.id ? { ...it, ...newAttrs } : it))
                      )
                    }
                  />
                ))}
              </Layer>

              {/* Layer 2: Lasers & Rays (always on top) */}
              <Layer>
                {lasers.map((el) => {
                  const segmentsList = simulateMultiLensRefraction(el, lenses);
                  return (
                    <Laser
                      key={el.id}
                      shapeProps={el}
                      segmentsList={segmentsList}
                      isSelected={selectedId === el.id}
                      onSelect={() => setSelectedId(el.id)}
                      onChange={(newAttrs) =>
                        setElements((prev) =>
                          prev.map((it) => (it.id === el.id ? { ...it, ...newAttrs } : it))
                        )
                      }
                    />
                  );
                })}
              </Layer>
            </Stage>
          </div>
        </Grid>
      </Grid>
    </Box>
  );
}
