import { configureStore } from "@reduxjs/toolkit";
import ElectronicsSlice from "./slices/ElectronicsSlice";

const store = configureStore({
  reducer: {
    Electronics: ElectronicsSlice,
  },
});

export default store;