import React, {useEffect, useState, useContext}from 'react'
import { ShopContext } from '../../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';
const RelatedProduct = ({category, subCategory}) => {
  const {products} = useContext(ShopContext);
  const [related, setRelated] = useState([])

  useEffect(()=>{

if(products.length > 0){
let productCopy = products.slice()

productCopy = productCopy.filter((item)=> category === item.category)
productCopy = productCopy.filter((item)=>subCategory === item.subCategory)

setRelated(productCopy.slice(0,5))
}

  },[products])
  return (
    <div className='my-24'>
<div className='text-center text-3xl py-2'>
<Title text1={"RELATED"} text2={"PRODUCT"}/>
</div>
<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
{
  related.map((product, index)=>{
  return <ProductItem key={index} id={product._id} image={product.image} name={product.name} price={product.price}/>
  })
}
</div>
    </div>
  )
}

export default RelatedProduct