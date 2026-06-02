import React from 'react'
import { useStore } from '@/store/ProductStore'
const Cart = () => {
    const cart = useStore(s => s.cart)
  return (
    <ul>{cart.map(item =>(
        <li key={item.id}>{
            item.name || item.price
        }</li>
    ))}</ul>
  )
}

export default Cart