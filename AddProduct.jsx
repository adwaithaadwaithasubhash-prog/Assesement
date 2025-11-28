import React from 'react'
import { useForm } from 'react-hook-form'
import {useNavigate} from 'react-router-dom'
const AddProduct = () => {
  const {register,handleSubmit,reset} =useForm()
  const navigate = useNavigate()
  const onSubmit= async(data) =>{
    console.log(data)
    const response = await fetch("http://localhost:3000/product",{
      method:"POST",
      headers:{
        "Content Type":"application/json"
      },
      body:JSON.stringyfy(data)
})
    if(!response.ok){
      throw new Error("Failed to add product")
    }
    alert('Product Added!')
    reset()
    navigate('/product') //go to products page on client side
  }
   return (
    <div className='flex justify-center items-center min-hscreeen bg-gray-100'>
      <form className='bg-white p-6 rounded-lg shadow-md w-96 space-y-4' onSubmit={handleSubmit(onSubmit)}>
      <h2 className='text-xl font-semibold text-center'>Add product</h2>
      <input placeholder='Enter product name'
      className='w-full border p-2 rounded'
      {...register("name")}
      />
      <input placeholder='Enter product price'
      className='w-full border p-2 rounded'
      {...register("price")}
      />
      <input placeholder='Enter product image'
      className='w-full border p-2 rounded'
      {...register("image")}
      />
      <input placeholder='Enter product discription'
      className='w-full border p-2 rounded'
      {...register("discription")}
      />
      <button className='w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded'>
        Add product
</button>
</form>
</div>
     
  )
}

export default AddProduct