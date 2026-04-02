import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApi } from './redux/ProductCart';
import ProductCart from './ProductCart';

const Product = () => {

    const dispatch = useDispatch();
    const state = useSelector(v => v.products.items)

    useEffect(() => {
        dispatch(fetchApi())
    },[dispatch])


    return (
        <div className='max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>

            {
                state.map(v => <ProductCart key={v.id} p={v}></ProductCart>)
            }

        </div>
    );
};

export default Product;