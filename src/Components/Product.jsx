import React from 'react';

const Product = ({ product, handleSelect, cart }) => {
    const { name, image, category, price, id } = product;

    const isInCart = cart.some(item => item.id === id); // ✅ check if already in cart

    return (
        <div className="card bg-base-100 w-full shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={image}
                    alt={category}
                    className="rounded-xl w-40 h-40 object-cover"
                />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{name}</h2>
                <p>Category: {category}</p>
                <p>Price: ${price}</p>
                
                <div className="card-actions w-full">
                    <button
                        onClick={() => handleSelect(product)}
                        disabled={isInCart} // ✅ disable button if already in cart
                        className={`btn w-full rounded-4xl text-white font-bold 
                            ${isInCart ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#23BE0A]'}`}
                    >
                        {isInCart ? 'Added' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Product;
