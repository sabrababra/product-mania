import React from 'react';

const Product = ({ product,handleSelect }) => {
    const { name,image,category,price } = product
    return (
        <div className="card bg-base-100 w-full shadow-sm ">
            <figure className="px-10 pt-10">
                <img
                    src={image}
                    alt={category}
                    className="rounded-xl w-40 h-40" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{name}</h2>
                <p>Price:${price}</p>
                <div className="card-actions w-full">
                    <button 
                    onClick={()=>handleSelect(product)}
                    className="btn  text-white font-bold bg-[#23BE0A] rounded-4xl w-full">Add to cart</button>
                </div>
            </div>
        </div>
    );
};

export default Product;