import React, { useContext, useState,useEffect } from 'react'
import { ShopContext } from '../../context/ShopContext'
import Title from '../Components/Title'
import ProductItem from '../Components/ProductItem'

const Collection = () => {
  const {products, search, showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(true)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
 const [subCategory, setSubCategory] = useState([])
const [sortType, setSortType] = useState("relevant")


const toggleCategory =(e)=>{
if(category.includes(e.target.value)){
setCategory(prev=> prev.filter(item=> item !== e.target.value))
}else{
  setCategory(prev=>[...prev, e.target.value])
}
}

const toggleSub=(e)=>{
if(category.includes(e.target.value)){
setSubCategory(prev=> prev.filter(item=> item !== e.target.value))
}else{
  setSubCategory(prev=>[...prev, e.target.value])
}
}



const applyFilter= ()=>{
  let  productsCopy = products.slice()

if(showSearch && search){
  productsCopy = productsCopy.filter(item=> item.name.toLowerCase().includes(search.toLowerCase()))
}

  if(category.length > 0){
    productsCopy = productsCopy.filter(item => category.includes(item.category))
  }
  if(subCategory.length > 0){
   productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
  }
  setFilterProducts(productsCopy)
}

const sortProduct =()=>{
  let fpCopy = filterProducts.slice()
  switch(sortType){
    case"low-high":
    setFilterProducts(fpCopy.sort((a, b)=>a.price - b.price));
    break;
    case "high-low":
      setFilterProducts(fpCopy.sort((a, b)=>b.price- a.price));
      break;
    default:
     applyFilter()
  break;
  }
}




useEffect(()=>{
applyFilter()
},[category, subCategory, search, showSearch, products])

  useEffect(()=>{
setFilterProducts(products)
  },[])

    useEffect(()=>{
sortProduct();
  },[sortType])

   return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
<div className='min-w-60'>
<p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-2xl flex items-center cursor-pointer gap-2'>FILTERS</p>
{/* Categories filter*/}
<div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'}`}>
<p className='mb-3 text-sm font-medium'>CATEGORIES</p>
<div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
  <p className='flex gap-2'>
    <input type="checkbox" value={'Men'} onChange={toggleCategory}/>MEN
  </p>
 <p className='flex gap-2'>
    <input type="checkbox" value={'Women'} onChange={toggleCategory}/>WOMEN
  </p>
   <p className='flex gap-2'>
    <input type="checkbox" value={'Kids'} onChange={toggleCategory}/>KIDS
  </p>
</div>
</div>
<div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'}`}>
<p className='mb-3 text-sm font-medium'>TYPE</p>
<div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
  <p className='flex gap-2'>
    <input type="checkbox" value={'Topwear'} onChange={toggleSub}/>TOPWEAR
  </p>
 <p className='flex gap-2'>
    <input type="checkbox" value={'Bottomwear'}onChange={toggleSub}/>BOTTOMWEAR
  </p>
   <p className='flex gap-2'>
    <input type="checkbox" value={'Winterwear'} onChange={toggleSub}/>WINTERWEAR
  </p>
</div>
</div>

</div>

<div className='flex-1'>
<div className='flex justify-between text-base sm:text-2xl mb-4 mt-2'>
<Title text1={"ALL"} text2={"COLLECTIONS"}/>
<select onChange={(e)=>setSortType(e.target.value)} className='border border-gray-300 text-sm px-2'>
<option value={"relevant"}>Sort by: Relevant</option>
<option value={"low-high"}>Sort by: Low To High</option>
<option value={"high-low"}>Sort by: High To Low</option>
</select>
</div>
</div>

<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

{
  filterProducts.map((product, index)=>{
    return <ProductItem key={index} id={product._id} image={product.image} name={product.name} price={product.price}/>
  })
}
</div>

    </div>
  )
}

export default Collection