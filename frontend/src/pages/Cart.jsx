import React, { useContext, useState, useEffect } from 'react'
import { ShopContext } from '../../context/ShopContext'
import Title from '../Components/Title'
import { FaRegTrashAlt } from "react-icons/fa";
import CartTotal from '../Components/CartTotal';


const Cart = () => {
  const { products, currency, cartItems, updateCartItem, removeFromCart, delivery_fee, navigate} = useContext(ShopContext)
  const [cartData, setCartData] = useState([]);


  useEffect(() => {

    const tempData = []
    if(products.length > 0){
    for (const productId in cartItems) {
      const sizes = cartItems[productId]
      for (const size in sizes) {
        const qty = sizes[size]
        if (qty && qty > 0) {
          const product = products.find((p) => p._id === productId)
          if (product) {
            tempData.push({ product, size, quantity: qty })
          }
        }
      }
    }
    }
  
    setCartData(tempData)
  }, [cartItems, products])

  const total = cartData.reduce((sum, entry) => sum + (entry.product.price || 0) * entry.quantity, 0)

  if (cartData.length === 0) {
    return (
      <div className="border-t pt-14">
        <div className="text-2xl mb-3">
          <Title text1={"YOUR"} text2={"CART"} />
        </div>
        <div className="p-6 text-red-400 ">There Are No Items In Your Cart.</div>
      </div>
    )
  }

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      <div className="p-6 space-y-4">
        {cartData.map((entry, idx) => (
          <div key={`${entry.product._id}-${entry.size}-${idx}`} className="flex items-center gap-4 border p-4 rounded">
            <img src={entry.image || entry.product.image?.[0]} alt={entry.product.name} className="w-20 h-20 object-cover" />

            <div className="flex-1">
              <div className="font-medium">{entry.product.name}</div>
              <div className="text-sm text-gray-600">Size: {entry.size}</div>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateCartItem(entry.product._id, entry.size, -1)} className="px-2 py-1 border rounded">-</button>
                <div className="px-3">{entry.quantity}</div>
                <button onClick={() => updateCartItem(entry.product._id, entry.size, 1)} className="px-2 py-1 border rounded">+</button>
                <button onClick={() => removeFromCart(entry.product._id, entry.size)} className="ml-4 text-red-600"><FaRegTrashAlt className='size-6'/></button>
              </div>
            </div>

            <div className="text-right">
              <div className="font-semibold">{currency}{(entry.product.price * entry.quantity).toFixed(2)}</div>
              <div className="text-sm text-gray-600">{currency}{entry.product.price.toFixed(2)} each</div>
            </div>
          </div>
        ))}

        <div className="text-right space-y-1">
         <CartTotal/>
        </div>
        <div className='w-full text-end'>
          < button onClick={()=>navigate('/place-order')} className='bg-black text-white cursor-pointer p-4 hover:rounded-3xl'>PROCEED TO CHECKOUT</button>

        </div>
      </div>
    </div>
  )
}

export default Cart