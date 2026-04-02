import React from 'react';
import Navbar from './Navbar';
import Product from './Product';
import { useDispatch } from 'react-redux';
import { reset } from './redux/counterSlice';

const App = () => {

  const dispatch = useDispatch();

  return (
    <div>
      <Navbar></Navbar>
      <div className='flex justify-center my-5'>
        <button onClick={() => dispatch(reset())} className='btn btn-info'>Reset</button>
      </div>
      <Product></Product>
    </div>
  );
};

export default App;