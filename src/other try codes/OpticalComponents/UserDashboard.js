// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Grid from "@mui/material/Grid";
// import styled from "@emotion/styled";
// import Paper from "@mui/material/Paper";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: "center",
//   color: (theme.vars ?? theme).palette.text.secondary,
//   ...theme.applyStyles("dark", {
//     backgroundColor: "#1A2027",
//   }),
// }));

// export default function UserDashboard() {
//   return (
//     <Box sx={{ flexGrow: 1 }}>

//       <AppBar position="sticky" sx={{backgroundColor:"black"}}>
//         <Toolbar>
//           <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
//             Opti-Sim
//           </Typography>
//           <Button color="inherit">Login</Button>
//         </Toolbar>
//       </AppBar>

//       <Grid container spacing={2} sx={{ margin: "8px", height: "calc(100vh - 80px)" }}>

//         <Grid size={2.5} sx={{border: "4px solid black", height: "100%"}}>
//           <Item sx={{ height: "100%", boxSizing: "border-box", overflowY: "scroll" }}>
//           <img src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=" />
//           </Item>
//         </Grid>

//         <Grid size={9.5} sx={{ border: "5px solid black" }}>
//           <Item sx={{ height: "100%", boxSizing: "border-box" }}>Column 2</Item>
//         </Grid>

//       </Grid>

//     </Box>
//   );
// }

// import ConvexLens from "./ConvexLens.js";
// import Laser from "./Laser.js";

// export default function UserDashboard() {
//   return (
//     <div>
//     <ConvexLens />
//     <Laser />
//   </div>
//   )
// }

// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import { styled } from "@mui/material/styles";
// import Paper from "@mui/material/Paper";
// import Grid from "@mui/material/Grid";

// import ConvexLens from "./ConvexLens";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: "center",
//   color: (theme.vars ?? theme).palette.text.secondary,
//   position: "relative",
// }));

// export default function UserDashboard() {
//   const [droppedItems, setDroppedItems] = React.useState([]);
//   const dropAreaRef = React.useRef(null);

//   const draggingRef = React.useRef({
//     activeIndex: null,
//     offsetX: 0,
//     offsetY: 0,
//   });

//   const SIDEBAR_IMAGE =
//     "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=";

//   // ---- Sidebar drag start ----
//   const handleDragStartFromSidebar = (e, payload) => {
//     e.dataTransfer.setData("application/json", JSON.stringify(payload));
//   };

//   // ---- Drop handlers ----
//   const handleDragOver = (e) => e.preventDefault();

//   const handleDrop = (e) => {
//     e.preventDefault();
//     let payload;
//     try {
//       payload = JSON.parse(e.dataTransfer.getData("application/json"));
//     } catch {
//       return;
//     }

//     const dropRect = dropAreaRef.current.getBoundingClientRect();
//     const x = e.clientX - dropRect.left;
//     const y = e.clientY - dropRect.top;

//     if (payload.action === "new") {
//       if (payload.type === "convexLens") {
//         setDroppedItems((prev) => [
//           ...prev,
//           { id: Date.now(), type: "convexLens", x, y },
//         ]);
//       } else if (payload.url) {
//         const imgWidth = 120;
//         const imgHeight = 90;
//         setDroppedItems((prev) => [
//           ...prev,
//           {
//             id: Date.now(),
//             type: "image",
//             url: payload.url,
//             x: x - imgWidth / 2,
//             y: y - imgHeight / 2,
//             width: imgWidth,
//             height: imgHeight,
//           },
//         ]);
//       }
//     }
//   };

//   // ---- Pointer events for dragging inside right panel ----
//   const handlePointerDown = (e, index) => {
//     e.stopPropagation();
//     const dropRect = dropAreaRef.current.getBoundingClientRect();
//     const item = droppedItems[index];

//     draggingRef.current = {
//       activeIndex: index,
//       offsetX: e.clientX - dropRect.left - item.x,
//       offsetY: e.clientY - dropRect.top - item.y,
//     };

//     window.addEventListener("pointermove", handlePointerMove);
//     window.addEventListener("pointerup", handlePointerUp);
//   };

//   const handlePointerMove = (e) => {
//     const { activeIndex, offsetX, offsetY } = draggingRef.current;
//     if (activeIndex === null) return;

//     const dropRect = dropAreaRef.current.getBoundingClientRect();

//     setDroppedItems((prev) => {
//       const newArr = [...prev];
//       newArr[activeIndex] = {
//         ...newArr[activeIndex],
//         x: e.clientX - dropRect.left - offsetX,
//         y: e.clientY - dropRect.top - offsetY,
//       };
//       return newArr;
//     });
//   };

//   const handlePointerUp = () => {
//     draggingRef.current = { activeIndex: null, offsetX: 0, offsetY: 0 };
//     window.removeEventListener("pointermove", handlePointerMove);
//     window.removeEventListener("pointerup", handlePointerUp);
//   };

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

//       <Grid
//         container
//         spacing={2}
//         sx={{ margin: "8px", height: "calc(100vh - 80px)" }}
//       >
//         {/* Left Sidebar */}
//         <Grid item size={2.5} sx={{ border: "4px solid black", height: "100%", overflowY: "scroll" }}>
//           <Item sx={{ height: "100%", boxSizing: "border-box" }}>
//             <Typography variant="h6" sx={{ mb: 1 }}>
//               Components
//             </Typography>

//             {/* Image Components */}
//             <img
//               src={SIDEBAR_IMAGE}
//               alt="component"
//               width="120"
//               draggable
//               onDragStart={(e) =>
//                 handleDragStartFromSidebar(e, {
//                   action: "new",
//                   url: SIDEBAR_IMAGE,
//                 })
//               }
//               style={{
//                 cursor: "grab",
//                 borderRadius: 6,
//                 display: "block",
//                 margin: "10px auto",
//               }}
//             />

//             {/* Convex Lens Component */}

//             <div
//               draggable
//               onDragStart={(e) =>
//                 handleDragStartFromSidebar(e, {
//                   action: "new",
//                   type: "convexLens",
//                 })
//               }
//               style={{
//                 width: "120px",
//                 height: "120px",
//                 margin: "10px auto",
//                 border: "2px dashed #aaa",
//                 borderRadius: "8px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 cursor: "grab",
//               }}
//             >
//               <Typography variant="body2">Convex Lens</Typography>
//             </div>

//           </Item>
//         </Grid>

//         {/* Right Display Area */}
//         <Grid item size={9.5} sx={{ border: "4px solid black", position: "relative" }}>
//           <Item
//             ref={dropAreaRef}
//             onDragOver={handleDragOver}
//             onDrop={handleDrop}
//             sx={{
//               height: "100%",
//               boxSizing: "border-box",
//               position: "relative",
//               overflow: "hidden",
//             }}
//           >
//             <Typography variant="h6" sx={{ mb: 1 }}>
//               Drop Area
//             </Typography>

//             {droppedItems.map((item, index) => {
//               if (item.type === "image") {
//                 return (

//                   <img
//                     key={item.id}
//                     src={item.url}
//                     alt="dropped"
//                     draggable={false}
//                     onPointerDown={(e) => handlePointerDown(e, index)}
//                     style={{
//                       position: "absolute",
//                       left: item.x,
//                       top: item.y,
//                       width: item.width,
//                       height: item.height,
//                       cursor: "grab",
//                       userSelect: "none",
//                       touchAction: "none",
//                     }}
//                   />

//                 );
//               } else if (item.type === "convexLens") {
//                 return (
//                   <div
//                     key={item.id}
//                     onPointerDown={(e) => handlePointerDown(e, index)}
//                     style={{
//                       position: "absolute",
//                       left: item.x - 100,
//                       top: item.y - 150,
//                       width: "200px",
//                       height: "300px",
//                       cursor: "grab",
//                     }}
//                   >
//                     <ConvexLens />
//                   </div>
//                 );
//               } else {
//                 return null;
//               }
//             })}
//           </Item>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }











import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";

export default function UserDashboard() {
  const divStyle = {
    width: "350px",
    height: "370px",
    padding: "10px",
    border: "2px dashed #aaaaaa",
    position: "relative",
  };

  const img1Style = {
    width: "100px",
    height: "auto",
    cursor: "move",
    position: "absolute",
    userSelect: "none",
  };

  const alphaStyle = {
    display: "none",
    position: "absolute",
    width: "100px",
    height: "auto",
    cursor: "move",
    userSelect: "none",
  };

  function dragstartHandler(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
  }

  function dragoverHandler(ev) {
    ev.preventDefault();
  }

  function dropHandler(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    if (data !== "img1") return;

    const img = document.getElementById("alpha");
    const container = ev.currentTarget;

    img.style.display = "block";
    img.style.position = "absolute";
    container.appendChild(img);
    img.draggable = false;

    const rect = container.getBoundingClientRect();
    const imgW = img.offsetWidth;
    const imgH = img.offsetHeight;

    const left = ev.clientX - rect.left - imgW / 2;
    const top = ev.clientY - rect.top - imgH / 2;

    img.style.left = left + "px";
    img.style.top = top + "px";

    makeDraggableInsideDiv(img, container);
  }

  function makeDraggableInsideDiv(el, container) {
    let offsetX, offsetY, isDown = false;

    el.onmousedown = function (e) {
      isDown = true;
      offsetX = e.offsetX;
      offsetY = e.offsetY;
    };

    document.onmouseup = function () {
      isDown = false;
    };

    document.onmousemove = function (e) {
      if (!isDown) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - offsetX;
      const y = e.clientY - rect.top - offsetY;

      el.style.left =
        Math.min(Math.max(0, x), rect.width - el.offsetWidth) + "px";
      el.style.top =
        Math.min(Math.max(0, y), rect.height - el.offsetHeight) + "px";
    };
  }

  return (

    
    <div>
        
      <h1>Drag and Drop Inside Div</h1>
      <p>Drag the image into the rectangle, then move it freely inside:</p>

      {/* ✅ FIX: use camelCase event names & pass functions */}
      <div
        id="div1"
        onDrop={dropHandler}
        onDragOver={dragoverHandler}
        style={divStyle}
      ></div>

      <br />

      {/* ✅ No duplicate div */}
      <div style={divStyle}>
      <img
        id="img1"
        src="https://www.w3schools.com/html/img_logo.gif"
        draggable
        onDragStart={dragstartHandler}
        width="100"
        style={img1Style}
      />
      </div>

      <img
        id="alpha"
        src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8="
        style={alphaStyle}
      />
    </div>
  );
}
