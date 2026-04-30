import React from 'react'
import products from '../data/products'
import ProductCard from './ProductCard'

const ProductList = () => {
  return (
    <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}>
      {
        products.map((prods)=>(
            <ProductCard key={prods.id} product={prods}/>
        ))
      }
    </div>
  )
}

export default ProductList
