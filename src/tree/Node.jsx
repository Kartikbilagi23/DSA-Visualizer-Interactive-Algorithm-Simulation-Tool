import React from 'react'

export const Treenode = ({x,y,value,highlight}) => {
  return (
    <g>
      <circle cx={x} cy={y} r="20" 
      fill={highlight?"#FFD54F":"#90CAF9"}
      stroke="black"
      strokeWidth="2"/>
        <text x={x} y={y+5} textAnchor='middle' fontSize="14" fill='black'>
          {value}
        </text>
        </g>
  )
}
