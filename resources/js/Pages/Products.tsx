import Button from "@/Components/Button"
import Cart from "@/Components/Cart"
import ListItem from "@/Components/ListItem"
interface productType{
    id:number,
    name:string,
    price:number
}
const products:productType[] = [
{
    id:1,
    name:"Product1",
    price: 30.00
},
{
    id:2,
    name:"Product2",
    price: 20.00
},
{
    id:3,
    name:"Product3",
    price: 35.00
},
{
    id:4,
    name:"Product4",
    price: 18.00
}
]
const Products = () =>{
    return(
        <>
        {products.map(p =>(
         <div className="grid">
          <ListItem key={p.id} p={p}/>
         </div>
        ))}
        <div className="mt-5">
            Cart:
            <Cart/>
        </div>
        </>
    )
}
export default Products