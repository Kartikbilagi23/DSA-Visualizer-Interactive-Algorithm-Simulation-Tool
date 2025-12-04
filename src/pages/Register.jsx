import React,{useState} from 'react'
import {api} from "../api/axios"
export const Register=()=>{
  const [form, setform] = useState({
    name:"",
    email:"",
    password:""
  })
  const handlechange=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  };
  const handlesubmit=async(e)=>{
    e.preventdefault();
    try {
      const res=await api.post('/auth/register',form);
      alert("Registered Successfully")
      console.log(res.data)
    } catch (err) {
      alert(err.response?.data?.message||"error");
    }
  }
  return (
    <div className='flex items-center justify-center h-screen'>
      <form onSubmit={handlesubmit} className='p-6 bg-white shadow-lg rounded w-96'>
        <h2 className='text-2xl font-bold mb-4'>Register</h2>
        <input className='border p-2 w-full mb-3' type='text' placeholder='Enter Name:' onChange={handlechange}/>
        <input className='border p-2 w-full mb-3' type='email' placeholder='Enter Email:' onChange={handlechange}/>
        <input className='border p-2 w-full mb-3' type='password' placeholder='Password:' onChange={handlechange}/>
        <button className='bg-blue-600 text-white w-full p-2 rounded'>Register</button>
      </form>
    </div>
  )
}
