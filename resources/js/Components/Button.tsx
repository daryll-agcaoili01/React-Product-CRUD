import React from 'react'
import { useStore } from '../store/ProductStore'
interface dataType{
    id:number,
    name:string,
    price:number
}
interface dataProp{
    data:dataType[]
}
const Button = ({id,name,price}:dataType) => {

 const addCart = useStore((s) => s.addCart)
 const handleData = () =>{
    addCart({id,name,price})
 }
  return (
    <button onClick={handleData}>Button</button>
  )
}

export default Button