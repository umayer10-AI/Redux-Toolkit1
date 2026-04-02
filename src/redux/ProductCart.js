import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchApi = createAsyncThunk("products", async() => {
    const a = await axios.get("https://dummyjson.com/products")
    return a.data.products
})

const initialState = {
    items: [],
    status: undefined,
    error: null,
}

export const productCart = createSlice({
    name: "productCart",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchApi.fulfilled,(v,action) => {
            v.status = "Successfull";
            v.items = action.payload
        })
    }
})

export default productCart.reducer