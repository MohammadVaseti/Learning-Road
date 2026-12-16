import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 2,
  },
  reducers: {
    inc: (state) => {
      state.value += 1;
    },
  },
});

export default counterSlice.reducer;
