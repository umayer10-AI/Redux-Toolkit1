import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
    arr: [],
    bool: false,
}

export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        plus: (v,action) => {
            const f = v.arr.find(x => x.id === action.payload.id)
            if(!f){
                v.value += 1
                v.arr.push(action.payload)
            }
        },
        minus: (v) => {
            v.value -= 1
        },
        reset: (v) => {
            v.value = 0;
            v.arr = [];
        },
        b: (v) => {
            v.bool = !v.bool;
        },
        filter: (v,action) => {
            v.arr = v.arr.filter(x => x.id !== action.payload)
            v.value -= 1
        }
    }
})

export const {plus,minus,reset,b,filter} = counterSlice.actions
export default counterSlice.reducer