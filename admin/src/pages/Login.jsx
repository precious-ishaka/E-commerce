import React,{useState} from 'react'
import axios from 'axios'
import { backendURL } from '../App';
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = ({setToken})=>{
const navigate = useNavigate()
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

  const handleSubmit =async (e)=>{
  try {
      e.preventDefault();
     const response = await axios.post(backendURL + '/api/user/admin',{email, password})
     console.log(response.data.token);
      if(response.data.success){
setToken(response.data.token)
navigate('/add')
      }else{
       toast.error(response.data.message) 
      }
      
  } catch (error) {
    console.log(error);
    
  }

  }

  return(
    <div className='min-h-screen flex items-center justify-center w-full'>
<div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
  <h1 className='text-2xl font-bold mb-4 text-center'>ADMIN PANEL</h1>
  <form onSubmit={handleSubmit}>
    <div className='mb-3 min-w-72'>
      <p className='text-sm font-medium mb-2 text-gray-300'>Email Address</p>
      <  input onChange={(e)=>setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="text" placeholder='Email' required />
    </div>
    <div className='mb-3 min-w-72'>
      <p className='text-sm font-medium mb-2 text-gray-300'>Password</p>
      <  input onChange={(e)=>setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Password' required/>
    </div>
    <button type='submit' className='mt-2 w-full py-2 px-4 rounded-md bg-black text-white'>Login</button>
  </form>
</div>

    </div>
  )
}

export default Login