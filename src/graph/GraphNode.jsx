import React from 'react'

export const GraphNode = ({ x, y, value, highlight }) => {
    return (
        <g>
            <circle
                cx={x}
                cy={y}
                r={highlight ? 25 : 20}
                fill={highlight ? "orange" : "skyblue"}
                stroke='black'
                strokeWidth='2'
            />
            <text
                x={x}
                y={y + 5}
                textAnchor='middle'
                fontWeight='bold'
                fill='white'
            >
                {value}
            </text>
        </g>
    )
}
