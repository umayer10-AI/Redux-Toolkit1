import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filter } from './redux/counterSlice';

const AddedCart = () => {

    const dispatch = useDispatch()
    const state = useSelector(v => v.counter.arr)
    

    return (
        <div className='max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>

            {
                state.map(v => (
                    <div className='border p-5 rounded-2xl space-y-2.5 hover:scale-105 bg-gray-900 transition duration-500'>
                        <div className='flex justify-end'>
                            <button className='btn btn-warning'>{v.availabilityStatus}</button>
                        </div>
                        <img className='h-25 rounded-2xl w-full object-cover' src={v.thumbnail} alt="" />
                        <h2 className='text-lg font-bold'>{v.brand}</h2>
                        <p className='font-semibold text-sm text-gray-400 line-clamp-2'>{v.description}</p>
                        <h2 className='font-bold text-2xl text-red-500'>⭐ <span>{v.rating}</span></h2>
                        <button onClick={() => dispatch(filter(v.id))} className='btn btn-error w-full'>remove</button>
                    </div>
                ))
            }

        </div>
    );
};

export default AddedCart;