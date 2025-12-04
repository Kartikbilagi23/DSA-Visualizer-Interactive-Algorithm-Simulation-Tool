import React from 'react'

const Logoutbutton = () => {
    const handlelogout=()=>{
        localStorage.removeItem("token");
        window.location.href="/";
    }
  return (
    <button onClick={handlelogout} className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700'>
        Logout
    </button>
  )
}

export default Logoutbutton