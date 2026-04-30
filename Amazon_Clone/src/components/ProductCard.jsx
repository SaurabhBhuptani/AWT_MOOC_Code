import React from 'react'

const ProductCard = ({product}) => {
  return (
    <div style={{border:"1px solid #ddd",
        width:"200px",
        padding:"10px"
    }}>
      <img src={product.image} alt={product.title} style={{width:"100%", height:"150px", objectFit:"contain"}}/>
      <p style={{fontWeight:"bold"}}>{product.title}</p>
      <p>{product.price}</p>
      <button style={{
        backgroundColor: "#ffd814",
        border: "none",
        padding: "8px",
        width: "100%",
        cursor: "pointer"
      }}>Add to Cart</button>

    </div>
  )
}

export default ProductCard
