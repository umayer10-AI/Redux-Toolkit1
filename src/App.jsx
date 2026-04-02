import React from 'react';
import Navbar from './Navbar';
import Product from './Product';
import { useDispatch, useSelector } from 'react-redux';
import { reset } from './redux/counterSlice';
import AddedCart from './AddedCart';

const App = () => {

  const dispatch = useDispatch();
  const bool = useSelector(v => v.counter.bool)
  // const state = useSelector(v => v.counter.arr)

  return (
    <div>
      <Navbar></Navbar>
      <div className='flex justify-center my-5'>
        <button onClick={() => dispatch(reset())} className='btn btn-info'>Reset</button>
      </div>
      
      {
          bool ? <AddedCart></AddedCart> : <Product></Product>
      }
      
    </div>
  );
};

export default App;