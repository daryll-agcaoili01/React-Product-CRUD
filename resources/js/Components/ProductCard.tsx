    import React, { memo, useState } from 'react'
    import {Heart,Eye} from 'lucide-react'
    import { useRef } from 'react'
    import {motion} from 'framer-motion'
    // import { Link } from 'inertiajs/react'
    import { Link } from '@inertiajs/react'
import { PopoverProps } from '@headlessui/react'
// import style from '../../css/ProductCard.module.css'

    interface pType{
        id:number,
        img:string,
        product_name:string,
        desc:string,
        is_new:boolean,
        is_featured:boolean
    }
    interface pProp{
        t:pType
    }
    const ProductCard = memo(({t}:pProp) => {
        
        console.count("Card")
        
        const [liked, setIsliked] = useState(false)
    return (
        <motion.div initial={{
            scale:0,
            opacity:0.5,
            // transform:translateY(-10px)
            y:-10
        }}
          animate={{
              scale: 1,
              opacity: 1,
              y:0
  }}
  transition={{
      duration: 0.9,
      type: "spring",
      stiffness: 120,
      damping: 12
  }} className={`card bg-base-100 w-96 shadow-sm text-white`}>
    <figure className='relative'>
        <button onClick={() => setIsliked(prev => !prev)}>
            <Heart className={`absolute top-[8px] right-[8px] transition ${liked?"fill-red-500 text-red-600":"text-gray-100"}`}/>
        </button>
           <Link href={route(`todoview.read`,t.id)}>
            <Eye className={`eye absolute top-[8px] left-[8px]`}/>
           </Link>
        <img
        src={`${t.img}`}
        alt="Shoes" 
        loading='lazy'/>
    </figure>
    <div className="card-body p-4">
        <h2 className="card-title font-semibold text-xl">
        {t.product_name}
        <div className="badge badge-secondary px-2">NEW</div>
        </h2>
        <p>{t.desc}</p>
        <div className="card-actions justify-end">
        <div className="badge badge-outline border-1 p-2">Fashion</div>
        <div className="badge badge-outline border-1 p-2">Products</div>
        </div>
    </div>
    </motion.div>
    )
    })

    export default ProductCard