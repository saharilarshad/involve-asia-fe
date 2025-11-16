import { UIState } from "@/interface/IResponse";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initializeState:UIState = {
  loading:false
}

const uiReactionsSlice = createSlice({
  name:"uiReactionsSlice",
  initialState:initializeState,
  reducers:{
    setLoading:(state, action:PayloadAction<boolean>) => {
      state.loading = action.payload
    }
  }

})

export const {setLoading} = uiReactionsSlice.actions
export default uiReactionsSlice.reducer