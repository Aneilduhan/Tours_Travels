import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/redux/Slice/cartSlices";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type dispatch = typeof store.dispatch;
