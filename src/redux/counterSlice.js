import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0
}

export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        plus: (v) => {
            v.value += 1
        },
        minus: (v) => {
            v.value -= 1
        },
        reset: (v) => {
            v.value = 0
        }
    }
})

export const {plus,minus,reset} = counterSlice.actions
export default counterSlice.reducer