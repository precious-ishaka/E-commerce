import React, { useState, useContext, useEffect } from 'react'
import { ShopContext } from '../../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () =>{
  const [mode, setMode] = useState('signup')
  const { token, setToken, login, navigate, backendURL } = useContext(ShopContext)
  const [name, setName] = useState('');
   const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false)

  const handleSub = async(e) =>{
    e.preventDefault()
    try {
      setLoading(true)
      if (mode === 'signup') {
        const res = await axios.post(`${backendURL}/api/user/register`, { name, email, password })
       
        if (res.data.success) {
          setToken(res.data.token);
           localStorage.setItem("token", res.data.token);
        } else {
          toast.error(res.data?.message || 'Registration failed')
        }
      } else {
        const res = await axios.post(`${backendURL}/api/user/login`, { email, password })
        
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
        } else {
          toast.error(res.data?.message || 'Login failed')
        }
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || error.message || 'Request failed')
    } finally {
      setLoading(false)
      setPassword('')
    }
  }

useEffect(()=>{
  if(token){
    navigate('/')
  }
},[token, navigate])

  return (
    <form onSubmit={handleSub} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-900'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{mode === 'signup' ? 'Sign Up' : 'Log In'}</p>
        <hr className='border w-8 h-0.5 bg-gray-800' />
      </div>
      {mode === 'signup' && (
        <input onChange={(e) => setName(e.target.value)} value={name} type='text' name='' className='w-full px-3 py-2 border border-gray-800' placeholder='Name' />
      )}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type='email' required name='' className='w-full px-3 py-2 border border-gray-800' placeholder='Email' />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type='password' required name='' className='w-full px-3 py-2 border border-gray-800' placeholder='Password' />
      <div className='w-full flex justify-between'>
        <p className='cursor-pointer'>Forgot your password</p>
        {mode === 'login' ? (
          <p onClick={() => setMode('signup')} className='cursor-pointer'>Create Account</p>
        ) : (
          <p onClick={() => setMode('login')} className='cursor-pointer'>Login</p>
        )}
      </div>
      <button disabled={loading} className='bg-black text-white cursor-pointer px-5 py-2' >{loading ? 'Please wait...' : (mode === 'signup' ? 'Sign Up' : 'Log In')}</button>
    </form>
  )
}

export default Login