import { configureStore } from "@reduxjs/toolkit"
import uiReactionReducer from "./slices/uiReactionsSlice";

export const store = configureStore({
  reducer: {
    uiReactions: uiReactionReducer,
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch