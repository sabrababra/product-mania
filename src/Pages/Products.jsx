import React, { useEffect, useState } from 'react';
import Product from '../Components/Product';
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filterProducts, setFilterProducts] = useState([]);
    const [active, setActive] = useState('All');
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetch("/productData.json")
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setFilterProducts(data);
            });
    }, []);

    const categories = ["All", "Electronics", "Books", "Clothing"];

    const handleFilterData = (category) => {
        if (category === 'All') {
            setFilterProducts(products);
        } else {
            const filtered = products.filter(p => p.category === category);
            setFilterProducts(filtered);
        }
    };

    const handleSelect = (product) => {
        const exist = cart.find(item => item.id === product.id);
        if (!exist) {
            setCart([...cart, { ...product, quantity: 1, currentPrice: Number(product.price) }]);
        }
    };

    const handlePlus = (id) => {
        const updated = cart.map(item => {
            if (item.id === id) {
                const newQuantity = item.quantity + 1;
                return {
                    ...item,
                    quantity: newQuantity,
                    currentPrice: item.price * newQuantity
                };
            }
            return item;
        });
        setCart(updated);
    };

    const handleMinus = (id) => {
        const updated = cart.map(item => {
            if (item.id === id && item.quantity > 1) {
                const newQuantity = item.quantity - 1;
                return {
                    ...item,
                    quantity: newQuantity,
                    currentPrice: item.price * newQuantity
                };
            }
            return item;
        });
        setCart(updated);
    };

    const handleDelete = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const totalPrice = cart.reduce((sum, item) => sum + item.currentPrice, 0);

    return (
        <div className='w-10/12 mx-auto mt-10'>
            <div className='grid grid-cols-4 gap-10'>
                {/* Product List Section */}
                <div className='bg-gray-50 p-10 rounded-xl col-span-4 md:col-span-4 lg:col-span-3'>
                    <h1 className='text-3xl font-bold'>Product List</h1>
                    <div className="flex flex-col md:flex-row lg:flex-row gap-3 justify-center my-6">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => {
                                    setActive(category);
                                    handleFilterData(category);
                                }}
                                className={`btn rounded-4xl
                                    ${active === category
                                        ? 'text-white font-bold bg-[#23BE0A]'
                                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {filterProducts.map(product => (
                            <Product
                                key={product.id}
                                product={product}
                                handleSelect={handleSelect}
                                cart={cart}   
                            />
                        ))}
                    </div>
                </div>

                {/* Shopping Cart Section */}
                <div className='bg-gray-50 rounded-xl py-10 px-5 col-span-4 md:col-span-2 lg:col-span-1'>
                    <h1 className='text-3xl font-bold'>Shopping Cart</h1>
                    {cart.length === 0 ? (
                        <h4 className='text-xl text-center font-semibold'>No data in cart</h4>
                    ) : (
                        <>
                            {cart.map(item => (
                                <div key={item.id}
                                    className='bg-white border rounded-xl p-5 mt-5 '>
                                    <h1 className='text-base font-bold'>{item.name}</h1>
                                    <div
                                        className='flex gap-5 items-center justify-between'
                                    >
                                        <div>
                                            <p className='text-lg font-bold'>${item.currentPrice.toFixed(2)}</p>
                                        </div>
                                        <div className='flex gap-3 items-center'>
                                            <FaMinus className='cursor-pointer' onClick={() => handleMinus(item.id)} />
                                            <p>{item.quantity}</p>
                                            <FaPlus className='cursor-pointer' onClick={() => handlePlus(item.id)} />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className='btn w-full mt-3 rounded-4xl bg-red-500 text-white text-lg font-bold'>
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <h2 className='text-xl font-bold text-center mt-3'>
                                Total: ${totalPrice.toFixed(2)}
                            </h2>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
