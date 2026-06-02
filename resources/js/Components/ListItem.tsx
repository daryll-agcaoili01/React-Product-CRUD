import React from 'react'
import Button from './Button'
interface prodType{
    id:number,
    name:string,
    price:number
}
interface pType{
    p:prodType
}
const ListItem = ({p}:pType) => {
  return (
    <>
              <div className="mb-5">
           <h2>{p.name}</h2>
           <p>{p.price}</p>
           <Button id={p.id} name={p.name} price={p.price}/>

          </div>
    </>
  )
}

export default ListItem