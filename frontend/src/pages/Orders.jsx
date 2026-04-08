import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../../context/ShopContext'
import Title from '../Components/Title'
import axios from 'axios'

const Orders = () => {
  const { products, currency, updateCartItem, navigate, backendURL, token } = useContext(ShopContext)
  const [orders, setOrders] = useState([])
  const [expanded, setExpanded] = useState(null)
  const [orderData,setOrderData] = useState([])

  const loadOrderData = async()=>{
    try {
      if(!token){
        return null
      }

      const res= await axios.post(backendURL + '/api/order/userorders',{}, {headers:{token}})
      if(res.data.success){
        setOrderData(res.data.orders.reverse())
      }
    } catch (error) {
      console.log('Error fetching the orders', error);
      
    }
  }
  useEffect(()=>{
loadOrderData()
  },[token])

  const handleReorder = (order) => {
    if (!order || !order.items) return
    order.items.forEach((it) => {
      updateCartItem(it._id, it.size, it.quantity)
    })
    navigate('/cart')
  }

  if (!orderData || orderData.length === 0) {
    return (
      <div className='border-t pt-14'>
        <div className='text-2xl mb-3'>
          <Title text1={'MY'} text2={'ORDERS'} />
        </div>
        <div className='p-6 text-gray-600'>You have no past orders.</div>
      </div>
    )
  }

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div className='p-6 space-y-4'>
        {orderData.map((order) => {
          return (
            <div key={order._id} className='border p-4 rounded'>
              <div className='flex justify-between items-center'>
                <div>
                  <div className='font-medium'>Order #{order._id}</div>
                  <div className='text-sm text-gray-600'>{new Date(order.date).toLocaleString()}</div>
                </div>
                <div className='text-right'>
                  <div className='font-semibold'>{currency}{order.amount.toFixed(2)}</div>
                  <div className='text-sm text-gray-600'>Method: {order.paymentMethod}</div>
                </div>
              </div>

              <div className='mt-3'>
                <button onClick={() => setExpanded(expanded === order._id ? null : order._id)} className='text-sm text-blue-600 mr-3'>
                  {expanded === order._id ? 'Hide Details' : 'View Details'}
                </button>
                <button onClick={() => handleReorder(order)} className='text-sm bg-black text-white px-3 py-1 rounded'>Reorder</button>
              </div>

              {expanded === order._id && (
                <div className='mt-4 space-y-2'>
                  {order.items.map((it, idx) => {
                    const product = products.find((p) => p._id === it._id) || {}
                    return (
                      <div key={idx} className='flex items-center gap-4'>
                        <img src={product.image?.[0] || ''} alt={product.name} className='w-16 h-16 object-cover' />
                        <div className='flex-1'>
                          <div className='font-medium'>{product.name || 'Product'}</div>
                          <div className='text-sm text-gray-600'>Size: {it.size} • Qty: {it.quantity}</div>
                        </div>
                        <div className='text-right'>
                          <div className='font-medium'>{currency}{((product.price || 0) * it.quantity).toFixed(2)}</div>
                          <div className='text-sm text-gray-600'>{currency}{(product.price || 0).toFixed(2)} each</div>
                        </div>
                      </div>
                    )
                  })}

                  <div className='text-right mt-2'>
                    <div className='font-semibold'>Total: {currency}{order.amount.toFixed(2)}</div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orders