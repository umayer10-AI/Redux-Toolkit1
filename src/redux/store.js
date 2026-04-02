import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./counterSlice"
import productReducer from "./ProductCart"

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        products: productReducer
    }
})