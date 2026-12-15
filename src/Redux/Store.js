import { configureStore } from "@reduxjs/toolkit";
import { roomsSlice } from "./userSlice";

export const store = configureStore({
  reducer: {
    yourRoom: roomsSlice,
  },
});