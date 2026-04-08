import React from 'react'
import Title from './Title'
import { ShopContext } from '../../context/ShopContext'
import { useContext, useState, useEffect } from 'react'
import ProductItem from './ProductItem'
const BestSeller = () => {
    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(()=>{
    const filterProducts = products.filter((item)=>item.bestseller)
    console.log(filterProducts);
    
    setBestSeller(filterProducts.slice(0,5));
    }, [products])

  return (
    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title text1={'BEST'} text2={'SELLER'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Shop the look. Feel the vibe.</p>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
{
    bestSeller.map((product, index)=>{
        return <ProductItem key={index} id={product._id} image={product.image} name={product.name} price={product.price}/>
    })
}
        </div>
      
    </div>
  )
}

export default BestSeller