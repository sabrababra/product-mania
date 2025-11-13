import React from 'react';
import { NavLink, useLocation } from 'react-router';

const Navbar = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    const getLinkClass=(path)=>{
         return currentPath === path
            ? "btn btn-outline border-[#23BE0A] text-[#23BE0A] font-semibold mx-3"
            : "work-sans-font text-lg text-[rgb(19,19,19,80%)] mx-3";
    }
    const link=<>
    <NavLink to='/home' className={getLinkClass('/home')}>Home</NavLink>
    <NavLink to='/products' className={getLinkClass('/products')}>Products</NavLink>
    <NavLink to='/about-us' className={getLinkClass('/about-us')} >About Us</NavLink>

    </>
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {link}
                            
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">Product Mania</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                       {link}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Login</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;