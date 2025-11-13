import React, { useEffect, useState } from 'react';
import Product from '../Components/Product';
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import cross from '../assets/image/cross.jpg'

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filterProducts, setFilterProducts] = useState([]);
    const [active, setActive] = useState('All')
    const [select, setSelect] = useState([]);
    useEffect(() => {
        fetch("/productData.json")
            .then(res => res.json())
            .then(data => {
                setProducts(data)
                setFilterProducts(data)
            })
    }, [])


    const categories = ["All", "Electronics", "Books", "Clothing"];

    const handleFilterData = (category) => {
        if (category === 'All') {
            setFilterProducts(products)
        } else {
            const filterData = products.filter(x => x.category === category);
            setFilterProducts(filterData)
        }
    }

    const handleSelect = (data) => {
        const priceValue = data.price;
        const exist = select.find(item => item.id === data.id)

        const newItem = {
            ...data,
            quantity: 1,
            currentPrice: priceValue
        }
        if (!exist) {
            setSelect([...select, newItem])
        }
    }

    const handlePlus = (id) => {
        const selectUpdateForPlus = select.map(item => {
            if (item.id === id) {
                const priceValue = item.price;
                return {
                    ...item,
                    quantity: 1 + item.quantity,
                    currentPrice: priceValue + item.currentPrice,

                }

            }
            return item;
        });
        setSelect(selectUpdateForPlus);
        console.log("click");
    }

    const handleMinus = (id) => {
        const selectUpdateForMinus = select.map(item => {
            if (item.id === id && item.quantity > 1) {
                const priceValue = item.price;
                return {
                    ...item,
                    quantity:  item.quantity-1,
                    currentPrice:  item.currentPrice-priceValue,

                }

            }
            return item;
        });
        setSelect(selectUpdateForMinus);
    
    }

    const handleDelete=(id)=>{
        const update = select.filter(a => a.id !== id);
    setSelect(update)
    }

    const totalPrice=select.reduce((preview,value)=>preview+value.currentPrice,0)


    return (
        <div className='w-10/12 mx-auto mt-10'>
            <div className='grid grid-cols-4 gap-10'>
                <div className='bg-gray-50 p-10 rounded-xl col-span-4 md:col-span-4 lg:col-span-3'>
                    <h1 className='text-3xl font-bold'>Product List </h1>
                    <div className="flex flex-col md:flex-row lg:flex-row gap-3 justify-center my-6">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    setActive(category)
                                    handleFilterData(category)
                                }}
                                className={`btn rounded-4xl
                            ${active === category
                                        ? '  text-white font-bold bg-[#23BE0A] '
                                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {
                            filterProducts?.map(product => <Product
                                key={product?.id}
                                product={product}
                                handleSelect={handleSelect}

                            />)
                        }
                    </div>
                </div>

                <div className='bg-gray-50 rounded xl py-10 px-5 col-span-4 md:col-span-2 lg:col-span-1'>
                    <h1 className='text-3xl font-bold'>Shopping Cart</h1>
                    {
                        select.length === 0 ?
                            <div>
                                <h4 className='text-xl text-center font-semibold'>No data in cart</h4>
                            </div>
                            : <div>
                                {
                                    select.map(x => <div
                                        key={x.id}
                                        className='bg-white border rounded-xl p-5 mt-5 flex gap-5 items-center justify-center'>
                                        <div>
                                            <h1 className='text-xl font-bold'>{x.name}</h1>
                                            <p className='text-lg font-bold'>${x.currentPrice.toFixed(2)}</p>
                                        </div>
                                        <div className='flex gap-3 items-center justify-center'>
                                            <div>
                                                <FaPlus
                                                    onClick={() => handlePlus(x.id)}
                                                />
                                                <FaMinus
                                                onClick={()=>handleMinus(x.id)}
                                                />
                                            </div>
                                            <div className='flex gap-3 justify-center items-center'>
                                                <p>{x.quantity}</p>
                                                <img 
                                                onClick={()=>handleDelete(x.id)}
                                                className='w-4 h-4' src={cross} alt="" />
                                            </div>
                                        </div>
                                    </div>)
                                }
                                <h2 className='text-xl font-semibold text-center mt-3'>Total:${totalPrice.toFixed(2)}</h2>
                            </div>
                    }
                </div>
            </div>
        </div>
    );
}

export default Products;