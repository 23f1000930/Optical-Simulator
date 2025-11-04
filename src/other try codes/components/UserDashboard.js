import React, { useState } from "react";
import { Stage, Layer } from "react-konva";
import ConvexLens from "./ConvexLens";
import Laser from "./Laser";

const UserDashboard = () => {
  const [selectedId, setSelectedId] = useState(null);

  const [lensProps, setLensProps] = useState({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    radiusX: 60,
    radiusY: 120,
    rotation: 0,
  });

  const [laserProps, setLaserProps] = useState({
    x: 100,
    y: window.innerHeight / 2 - 50,
    width: 50,
    height: 25,
  });

  return (
    <Stage
      width={window.innerWidth}
      height={window.innerHeight}
      style={{ backgroundColor: "#f4f4f4" }}
      onMouseDown={(e) => {
        // deselect when clicking empty space
        if (e.target === e.target.getStage()) {
          setSelectedId(null);
        }
      }}
    >
      <Layer>
        {/* Laser Source */}
        <Laser
          shapeProps={laserProps}
          isSelected={selectedId === "laser"}
          onSelect={() => setSelectedId("laser")}
          onChange={setLaserProps}
        />

        {/* Convex Lens */}
        <ConvexLens
          shapeProps={lensProps}
          isSelected={selectedId === "lens"}
          onSelect={() => setSelectedId("lens")}
          onChange={setLensProps}
        />
      </Layer>
    </Stage>
  );
};

export default UserDashboard;
