import { createSlice } from "@reduxjs/toolkit";

const ElectronicsSlice = createSlice({
  name: "Electronics",

  initialState: {
    items: ["Mobiles", "Laptops", "Watches"],
  },

  reducers: {
    addItems: (state, action) => {
      state.items.push(action.payload);
    },

    removeItems: (state) => {
      state.items.pop();
    },
  },
});

export const { addItems, removeItems } =
  ElectronicsSlice.actions;

export default ElectronicsSlice.reducer;