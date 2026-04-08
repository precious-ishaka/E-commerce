import React, { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const ShopContext = createContext()

const ShopContextProvider = ({ children }) => {
    const currency = '$'
    const delivery_fee = 10;
    const backendURL = import.meta.env.VITE_BACKEND_URL
    const [search, setSearch] = useState('')
    const [cartItems, setCartItems] = useState({})
    const [showSearch, setShowSearch] = useState(true);
    const navigate = useNavigate();
    const [products, setProducts] = useState([])
    const [token, setToken] = useState(() => localStorage.getItem('token') || '')

const addToCart = async (itemId, size)=>{
if(!size){
    toast.error('Select Product Size')
    return;
}

let cartData = structuredClone(cartItems);

if(cartData[itemId]){
    if(cartData[itemId][size]){
        cartData[itemId][size] +=1
    }else{
        cartData[itemId][size] = 1
    }
}else{
    cartData[itemId] = {}
    cartData[itemId][size] = 1
}
setCartItems(cartData)
if (token) {
    try {
        await axios.post(backendURL + '/api/cart/add', {itemId, size}, {headers:{token}})
    } catch (error) {
        console.log(error);
        
    }
}

}

const updateQty = async (itemId, size, quantity)=>{
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity

    setCartItems(cartData)

    if(token){
        try {
            await axios.post(backendURL + '/api/cart/update', {itemId, size, quantity}, {headers:{token}})
        } catch (error) {
            console.log(error);
            
        }
    }
}

const getCartTotal =()=>{
    let total = 0
    for(const items in cartItems){
        for(const item in cartItems[items]){
            const qty = cartItems[items][item]
            if(qty > 0) {
                const product = products.find(p => p._id === items)
                if(product) total += product.price * qty
            }
        }
    }
    return total;
}

const getCartCount =()=>{
    let total = 0
    for(const items in cartItems){
        for(const item in cartItems[items]){
            try {
              if(cartItems[items][item]) {
                total += cartItems[items][item]
              }
            } catch (error) {
                
            }
        }
    }
    return total;
}

const updateCartItem = async (itemId, size, delta)=>{
    let cartData = structuredClone(cartItems);
    if(!cartData[itemId] || !cartData[itemId][size]) return;
    cartData[itemId][size] += delta;
    if(cartData[itemId][size] <= 0){
        delete cartData[itemId][size];
        if(Object.keys(cartData[itemId]).length === 0){
            delete cartData[itemId];
        }
    }
    setCartItems(cartData);
    if(token){
        try {
            const newQty = cartData[itemId]?.[size] || 0;
            await axios.post(backendURL + '/api/cart/update', {itemId, size, quantity: newQty}, {headers:{token}})
        } catch (error) {
            console.log(error);
        }
    }
}

const removeFromCart = async (itemId, size)=>{
    await updateQty(itemId, size, 0);
}

const getProductData = async()=>{

 try {
      const res = await axios.get(backendURL + '/api/product/list')
      console.log(res);
      if(res.data.success){
        setProducts(res.data.products || []);
      }else{
        toast.error(res.data.message || 'Failed to fetch products')
        // Set dummy products for testing
        setProducts([
          {
            _id: '1',
            name: 'Sample Product 1',
            price: 100,
            image: ['https://via.placeholder.com/300'],
            category: 'Men',
            subCategory: 'Topwear',
            sizes: ['S', 'M', 'L'],
            bestseller: true
          },
          {
            _id: '2',
            name: 'Sample Product 2',
            price: 200,
            image: ['https://via.placeholder.com/300'],
            category: 'Women',
            subCategory: 'Bottomwear',
            sizes: ['S', 'M', 'L'],
            bestseller: false
          }
        ]);
      }

    } catch (error) {
       toast.error(error.response?.data?.message || error.message)
       // Set dummy products for testing
       setProducts([
         {
           _id: '1',
           name: 'Sample Product 1',
           price: 100,
           image: ['https://via.placeholder.com/300'],
           category: 'Men',
           subCategory: 'Topwear',
           sizes: ['S', 'M', 'L'],
           bestseller: true
         },
         {
           _id: '2',
           name: 'Sample Product 2',
           price: 200,
           image: ['https://via.placeholder.com/300'],
           category: 'Women',
           subCategory: 'Bottomwear',
           sizes: ['S', 'M', 'L'],
           bestseller: false
         }
       ]);
    }
    
}

const getUserCart = async( token )=>{
try {
    const res = await axios.post(backendURL + '/api/cart/get', {}, {headers:{token}})
    if(res.data.success){
        setCartItems(res.data.cartData)
    }
} catch (error) {
    console.log(error);
    
}
}

useEffect(()=>{
getProductData()


},[])

useEffect(()=>{ getProductData() },[backendURL])

useEffect(()=>{
   const storedToken = localStorage.getItem('token');
   if (storedToken) {
     setToken(storedToken);
     getUserCart(storedToken);
   }
},[])

const login = (newToken) => {
    setToken(newToken)
}

const logout = () => {
    navigate('/login');
    setToken('');
    setCartItems({});

}

        const value ={
            products, currency, delivery_fee, search, setSearch,
            showSearch, setShowSearch, cartItems, addToCart, setCartItems,
            getCartCount, getCartTotal, updateQty, updateCartItem, removeFromCart, navigate, backendURL, token, setToken,
            login, logout, isLoggedIn: Boolean(token)
        }

    return(
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider 