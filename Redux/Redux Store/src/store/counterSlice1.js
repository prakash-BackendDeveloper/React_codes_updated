import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const counterSlice1 = createSlice({
  name: "Counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    addCount: (state, action) => {
      state.count += action.payload;
    },
  },
});

export const { increment, decrement, addCount } = counterSlice1.actions;
export default counterSlice1.reducer;
