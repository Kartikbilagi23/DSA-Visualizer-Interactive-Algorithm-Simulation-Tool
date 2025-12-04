import React from "react";

export const GraphEdge = ({ from, to, weight }) => {
    if (!from || !to) return null;

    // Midpoint for weight label
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;

    return (
        <g>
            {/* Line */}
            <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="gray"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
            />

            {/* Weight Label */}
            {weight !== undefined && (
                <text
                    x={midX}
                    y={midY}
                    fontSize="14"
                    fill="black"
                    textAnchor="middle"
                >
                    {weight}
                </text>
            )}
        </g>
    );
};
