import React, {useState, useContext} from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/CartTotal'
import { assets } from '../assets/frontend_assets/assets'
import { ShopContext } from '../../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const { products, currency, delivery_fee,
            cartItems, addToCart, setCartItems,
            getCartCount, getCartTotal, navigate, backendURL, token, setToken,} = useContext(ShopContext)
  const [method, setMethod] = useState('COD')
 const [formData, setFormData] = useState({
  firstName: '', lastName: '', email: '', street: '',
   city: '', state: '', zipcode: '', country: '', phone: ''
 })




 const handleChange =(e)=>{
  const name = e.target.name
  const value = e.target.value
  setFormData(data=>({...data,[name]:value}))
 }

 const handleSubmit =async (e)=>{
    e.preventDefault();
   try {
    let orderItems = [];

    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item] > 0){
const itemInfo = structuredClone(products.find(product=> product._id === items))
if(itemInfo){
  itemInfo.size = item
   itemInfo.quantity = cartItems[items][item]
   orderItems.push(itemInfo)
}
        }
      }
    }

    let orderData ={
      address: formData,
      items: orderItems,
      amount: getCartTotal() + delivery_fee
    }

    switch(method){
      case 'COD':
  const res = await axios.post(backendURL + '/api/order/place', orderData,{headers:{token}})
  if(res.data.success){
setCartItems({})
navigate('/orders')
  }else{
    toast.error(res.data.message)
  }
      break; 

    
    }
   } catch (error) {
    console.log("Issue At Placing Orders", error);
   }


 }

  

  return (
    <form onSubmit={handleSubmit} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-120'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={"DELIVERY"} text2={"INFORMATION"}/>
        </div>

        <div className='flex gap-3'>
          <input onChange={handleChange} name='firstName'  type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='First Name'/>
          <input onChange={handleChange} name='lastName'  type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Last Name'/>
        </div>

        <input onChange={handleChange} name='email' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Email'/>
        <input onChange={handleChange} name='street'  type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Street'/>

        <div className='flex gap-3'>
          <input onChange={handleChange} name='city'  type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='City'/>
          <input onChange={handleChange} name='state'  type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='State'/>
        </div>

        <div className='flex gap-3'>
          <input onChange={handleChange} name='zipcode' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Zip code'/>
          <input onChange={handleChange} name='country' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Country'/>
        </div>

        <input onChange={handleChange} name='phone'  type='number' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' placeholder='Phone'/>

      </div>

      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal/>
        </div>

        <div className='mt-12'>
          <Title text1={"PAYMENT"} text2={"METHOD"}/>
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={()=>setMethod('stripe')} className='flex items-center gap-3  border-gray-300 shadow-xl p-2 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==="stripe"? 'bg-green-300  ':''}`}></p>
              <img src={assets.stripe_logo} className='mx-4 h-5' />
            </div>
            <div onClick={()=>setMethod('razorpay')} className='flex items-center gap-3  border-gray-300 shadow-xl p-2 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==="razorpay"? 'bg-green-300  ':''}`}></p>
              <img src={assets.razorpay_logo} className='mx-4 h-5' />
            </div>
            <div onClick={()=>setMethod('COD')} className='flex items-center gap-3 border-gray-300 shadow-xl p-2 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==="COD"? 'bg-green-300  ':''}`}></p>
              <p className='text-gray-500 text-sm font-meduim mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
        </div>

        <div className='w-full text-end mt-8'>
          <button type='submit' className='bg-black text-white cursor-pointer p-4 hover:rounded-3xl'>PLACE ORDER</button>
        </div>

      </div>
    </form>
  )
}

export default PlaceOrder