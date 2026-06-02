import { create } from 'zustand'
import React from 'react'
interface cartType{
    id:number,
    name:string,
    price:number
}
interface storeType{
    cart: cartType[],
    addCart:({id,name,price}:cartType)=> void
}
   export const useStore = create<storeType>((set)=>({
      cart:[],
        addCart: ({id,name,price}:cartType) =>
    set((state) => ({
      cart: [...state.cart, {id,name,price}],
    })),
    }))

