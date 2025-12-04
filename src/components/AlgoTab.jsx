import React from 'react'

export const AlgoTab = ({output}) => {
    if (!output||output.length===0) {
        return <div>No Algorithm Run Yet</div>
    }
  return (
    <div>
        <h3 className='text-4xl mb-11'>Algorithm Output</h3>
        {output.map((step,i)=>(
        <div key={i}>
            Step{i+1}:{typeof step==="string"? step:JSON.stringify(step)}
        </div>
        ))}
    </div>
  )
}
