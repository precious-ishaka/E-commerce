import React,{ useState,useEffect } from 'react'
import axios from 'axios'
import { backendURL } from '../App'
import { toast } from 'react-toastify'
import { MdDeleteForever } from "react-icons/md";





const Lists = ({token}) => {
  const [lists, setList] = useState([]);
  const currency = '$'


  const fetchList = async ()=>{
    try {
      const res = await axios.get( backendURL + '/api/product/list');
      if(res.data.success){
        setList(res.data.products || [])
      }else{
        toast.error(res.data.message || 'Failed to fetch products')
      }

    } catch (error) {
       toast.error(error.response?.data?.message || error.message)
    }

  }

  const removeproduct =async(id)=>{
    try {
      const res =await axios.post(backendURL + '/api/product/remove',{id},{headers:{token}})
      if (res.data.success) {
         toast.success('Product removed')
         await fetchList()
      }else{
         toast.error(res.data.message || 'Failed to remove product')
      }
    } catch (error) {
       toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(()=>{
    fetchList()
  },[])

  return (
   <>
   <p className='mb-2'>ALL PRODUCTS LIST</p>
   <div className='flex flex-col gap-2'>

    <div className=' hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
     <b>Image</b>
     <b>Name</b>
     <b>Category</b>
     <b>Price</b>
     <b className='text-center'>Delete</b>
    </div>

{/*product List */}
{
  lists.map((item, index)=>(
    <div key={item._id || index} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 px-2 py-1 border text-sm'>
      {
        (item.image?.[0] || item.Image?.[0]) ? (
          <img src={item.image?.[0] || item.Image?.[0]} alt={item.name} className='w-12 object-cover' />
        ) : (
          <div className='w-12 h-12 bg-gray-200 flex items-center justify-center text-xs text-gray-500'>No Image</div>
        )
      }
      <p>{item.name}</p>
      <p>{item.category}</p>
      <p>{currency} {item.price}</p>
      <p className='text-right md:text-center cursor-pointer text-lg' onClick={()=>removeproduct(item._id)}><MdDeleteForever /></p>
    </div>
  ))
}
   </div>
   </>
  )
}

export default Lists