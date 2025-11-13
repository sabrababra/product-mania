import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';


const Root = () => {
    return (
        <div className='bg-gray-100'>
            <Navbar/>
            <Outlet/>
        </div>
    );
};

export default Root;