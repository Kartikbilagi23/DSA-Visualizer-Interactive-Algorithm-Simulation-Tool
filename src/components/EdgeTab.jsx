import React from 'react'

export const EdgeTab = ({ edges }) => {
    return (
        <div>
            <h3 className='text-4xl mb-11'>Edge List</h3>
            {edges.map((e, i) => (
                <div key={i}>
                    {e.src} — {e.dest} ({e.weight})
                </div>
            ))}
        </div>
    )
}
