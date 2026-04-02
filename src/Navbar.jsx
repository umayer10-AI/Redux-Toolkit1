import React from 'react';
import { BsCart2 } from "react-icons/bs";
import { useDispatch, useSelector } from 'react-redux';
import { b } from './redux/counterSlice';

const Navbar = () => {

    const dispatch =  useDispatch()
    const cnt = useSelector(v => v.counter.value)

    return (
        <div>
            <div className="navbar bg-blue-900 shadow-sm px-10">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li><a>Item 1</a></li>
                    <li><a>Parent</a></li>
                    <li><a>Item 3</a></li>
                </ul>
                </div>
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 items-center gap-4">
                    <li><a>Item 1</a></li>
                    <li><a>Parent</a></li>
                    <li><a>Item 3</a></li>
                </ul>
            </div>
            <div onClick={() => dispatch(b())} className="navbar-end">
                <h2 className='text-3xl relative'><BsCart2 /></h2>
                <p className='absolute top-1 right-8 border py-0.5 px-2 rounded-full bg-red-600 text-sm'>{cnt}</p>
            </div>
            </div>
        </div>
    );
};

export default Navbar;