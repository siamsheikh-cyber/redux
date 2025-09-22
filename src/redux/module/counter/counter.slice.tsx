import { createSlice } from "@reduxjs/toolkit";

const initialState = { count: 0 }

const CounterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {

        increment: (state, actions) => {
            state.count = state.count + actions.payload;
            console.log(actions);

        },

        decrement: (state, actions) => {
            state.count = state.count - actions.payload;
            console.log(actions);

        },
    }
})

export default CounterSlice.reducer;

export const { increment, decrement } = CounterSlice.actions;