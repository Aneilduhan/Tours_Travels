import { Destination } from "@/types/alltypes";
import { createSlice } from "@reduxjs/toolkit";
import { PayloadAction } from "@reduxjs/toolkit";

type initStateType = {
  cartItems: Destination[];
  totalItems: number;
  totalprice: number;
};

const initialState: initStateType = {
  cartItems: [],
  totalItems: 0,
  totalprice: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Destination>) => {
      state.cartItems.push(action.payload);
    },
  },
});

export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer;
