import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react' 
import {Heart,IdCardIcon,ShoppingCart,Star} from 'lucide-react'

// import { useParams } from 'react-router-dom'
import { PageProps } from '@/types'
import { usePage } from '@inertiajs/react'

const TodoView = () => {
  const {id} = usePage().props
   console.log(id)
const {data:product, isPending, error} = useQuery({
  queryKey:['viewitem',id],
  queryFn:async ()=>{
    const {data} = await axios.get(`http://127.0.0.1:8000/todolist/todoview/api/${id}`)
    return data 
  },
  enabled:!!id,
  retry:false
})
 if(error) return "Got error"
 if(isPending) return <span className="loading loading-spinner loading-xl text-primary absolute"></span>
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">

        {/* Image */}
        <div>
          <img
            src={product.img}
            alt={product.product_name}
            className="w-full h-[450px] object-cover rounded-xl"
          />
        </div>

        {/* Details */}
        <div className="space-y-4">

          <h1 className="text-3xl font-bold">
            {product.product_name}
          </h1>

          <div className="flex items-center gap-2">
            <Star fill="gold" />
            {/* <span>{product.rating}</span> */}
          </div>

          <p className="text-3xl font-bold text-green-600">
            {/* ₱{product.price} */}
          </p>

          <p className="text-gray-600">
            {product.desc}
          </p>

          <div className="flex gap-3 pt-4">
            <button className="btn btn-primary">
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button className="btn btn-outline">
              <Heart size={18} />
              Wishlist
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TodoView