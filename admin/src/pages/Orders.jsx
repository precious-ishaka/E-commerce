import React, { useState, useEffect } from 'react';

import axios from 'axios'
import { backendURL } from '../App';

const Orders = ({token}) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async ()=>{
      if(!token){
    return null
  }

try {
const res = await axios.post(backendURL +'/api/order/list', {}, {headers: {token}})
if(res.data.success){
  setOrders(res.data.orders)
}
  
} catch (error) {
  console.log(error)
}
  }


  useEffect(()=>{
  fetchOrders()
  },[token])
  return (
    <div>
      <h3 className='text-lg font-semibold'>Orders</h3>
      <div>
        {orders.map((order, index) => (
          <div key={index} className='grid grid-cols-1 sm:grid-cols-[2fr_1fr] lg:grid-cols-[2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700'>
            <div>
              <div>
                {order.items.map((item, idx) => (
                  <p key={idx} className='py-0.5'>{item.name} x {item.quantity} <span className='text-gray-400'>{item.size}</span></p>
                ))}
              </div>
              <p className='mt-3 mb-2 font-medium'>{order.address.firstName + " " + order.address.lastName}</p>
              <div>
                <p>{order.address.street + ","}</p>
                <p>{order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode}</p>
              </div>
              <p>{order.address.phone}</p>
            </div>
            <div>
              <p className='text-sm sm:text-[15px]'>Items : {order.items.length}</p>
              <p className='mt-3'>Method : {order.paymentMethod}</p>
              <p>Payment : {order.payment ? 'Done' : 'Pending'}</p>
              <p>Date : {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <p className='text-sm sm:text-[15px]'>${order.amount}</p>
            <select className='p-2 font-semibold'>
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders