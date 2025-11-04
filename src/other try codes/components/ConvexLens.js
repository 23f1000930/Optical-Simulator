import React, { useEffect, useRef } from "react";
import { Ellipse, Transformer } from "react-konva";

const ConvexLens = ({ shapeProps, isSelected, onSelect, onChange }) => {
  const shapeRef = useRef();
  const transformerRef = useRef();

  useEffect(() => {
    if (isSelected) {
      transformerRef.current.nodes([shapeRef.current]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Ellipse
        onClick={onSelect}
        ref={shapeRef}
        {...shapeProps}
        fillLinearGradientStartPoint={{ x: -shapeProps.radiusX, y: 0 }}
        fillLinearGradientEndPoint={{ x: shapeProps.radiusX, y: 0 }}
        fillLinearGradientColorStops={[0, "#a2c2f2", 0.5, "#d6e8ff", 1, "#a2c2f2"]}
        shadowBlur={10}
        shadowColor="#9bbcf0"
        opacity={0.8}
        draggable
        onDragEnd={(e) => {
          onChange({
            ...shapeProps,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = shapeRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          node.scaleX(1);
          node.scaleY(1);

          onChange({
            ...shapeProps,
            x: node.x(),
            y: node.y(),
            rotation: node.rotation(),
            radiusX: Math.max(10, shapeProps.radiusX * scaleX),
            radiusY: Math.max(10, shapeProps.radiusY * scaleY),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={transformerRef}
          rotateEnabled={true}
          enabledAnchors={["middle-left", "middle-right"]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 10 || newBox.height < 10) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
};

export default ConvexLens;
