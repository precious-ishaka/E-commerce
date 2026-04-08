import React, { useContext, useMemo } from 'react'
import { ShopContext } from '../../context/ShopContext'

const CartTotal = () => {
  const { products, cartItems, currency, delivery_fee } = useContext(ShopContext)

  const subtotal = useMemo(() => {
    let sum = 0
    for (const productId in cartItems) {
      const sizes = cartItems[productId]
      for (const size in sizes) {
        const qty = sizes[size]
        if (!qty) continue
        const product = products.find((p) => p._id === productId)
        if (product) sum += (product.price || 0) * qty
      }
    }
    return sum
  }, [cartItems, products])

  const fee = Number(delivery_fee) || 0
  const grandTotal = subtotal + fee

  return (
    <div className="w-full max-w-xs mx-auto text-right">
      <div className="flex justify-between text-sm text-gray-700">
        <div>Subtotal</div>
        <div className="font-medium">{currency}{subtotal.toFixed(2)}</div>
      </div>

      <div className="flex justify-between text-sm text-gray-700">
        <div>Delivery Fee</div>
        <div className="font-medium">{currency}{fee.toFixed(2)}</div>
      </div>

      <div className="border-t mt-2 pt-2 flex justify-between text-lg font-semibold">
        <div>Grand Total</div>
        <div>{currency}{grandTotal.toFixed(2)}</div>
      </div>
    </div>
  )
}

export default CartTotal