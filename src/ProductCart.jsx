import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { plus } from './redux/counterSlice';

const ProductCart = ({p}) => {

    const dispatch = useDispatch();
    const [dis, setDis] = useState(false)

    const a = () => {
        dispatch(plus(p))
        setDis(true)
    }

    return (
        <div className='border p-5 rounded-2xl space-y-2.5 hover:scale-105 h-full bg-gray-900 transition duration-500'>
            <div className='flex justify-end'>
                <button className='btn btn-warning'>{p.availabilityStatus}</button>
            </div>
            <img className='h-25 rounded-2xl w-full object-cover' src={p.thumbnail} alt="" />
            <h2 className='text-lg font-bold'>{p.brand}</h2>
            <p className='font-semibold text-sm text-gray-400 line-clamp-2'>{p.description}</p>
            <h2 className='font-bold text-2xl text-red-500'>⭐ <span>{p.rating}</span></h2>
            <button onClick={a} disabled={dis} className='btn btn-accent w-full'>Add to Cart</button>
        </div>
    );
};

export default ProductCart;