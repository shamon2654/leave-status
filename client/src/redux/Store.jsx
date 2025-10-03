import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./reducer/authSlice"
import leaveReducer from "./reducer/leaveSlice"
export const store = configureStore({
  reducer: {
    auth: authReducer,
    leaves: leaveReducer,
  },
})
