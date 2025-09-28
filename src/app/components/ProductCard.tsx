"use client"

import Link from "next/link"

import { ProductType } from "../types"
import ProductList from "./ProductList"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"

const ProductCard = ({product}:{product:ProductType}) => {

  const [ProductTypes,setProductTypes] = useState({
    size: product.sizes[0],
    color:product.colors[0]
  })


  return (
    <div className="shadow-md rounded-md ">

      {/* Image  */}

       <Link href={`/products/${product.id}`} >
       <div className="">
        <img src={product.images[product.colors[0]]} alt={product.name} className="hover:scale-105 transition-all duration-300 "/>
       </div>
       </Link>

       {/* Product Details */}

       <div className="flex flex-col gap-4 ">
        <h1 className="font-medium ">{product.name}</h1>
        <p className="text-sm text-gray-500 fill">{product.shortDescription}</p>

        <div className="flex gap-15 mx-4 text-xs">

          {/* Product Size */}

         <div className="flex flex-col gap-1 " key="size">
          <span>Size</span>
          <select name="" id="">
            {product.sizes.map(size=>(
              <option value={size} key={size}>{size}</option>
            ))}
          </select>
         </div>

         {/* color */}
         <div className="flex flex-col gap-1">
          <span className="text-gray-400">Color</span>
         <div className="flex items-center gap-1 " >

          {product.colors.map(color=>(
            <div className="" key={color}>
            <div className="h-[14px] w-[14px] rounded-full" style={{backgroundColor:color}}/>
          </div>
          ))}
         </div>
         </div>
       </div>

      {/* Price AND cart Item */}

         <div className="flex items-center justify-between mx-2 my-2">
          <p>${product.price.toFixed(2)}</p>

          <button className=" flex items-center ring-1 ring-gray-200 shadow-lg rounded text-sm px-2 py-1 gap-2 cursor-pointer hover:text-white hover:bg-black transition-all duration-300   "> 
            <ShoppingCart className="h-4 w-4"/>
            Add to Cart 
            </button>

         </div>




       </div>

    

    </div>
  )
}

export default ProductCard
