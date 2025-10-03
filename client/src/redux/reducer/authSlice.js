import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import api from "../../utils/api"

const token = localStorage.getItem("token")

export const register = createAsyncThunk(
  "auth/register",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/auth/register", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      return res.data.msg || "Registration successful"
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data.msg || "Registration failed"
      )
    }
  }
)
export const login = createAsyncThunk("auth/login", async (form, thunkAPI) => {
  try {
    const res = await api.post("/auth/login", form)
    return res.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data.msg || "login failed")
  }
})

export const getUser = createAsyncThunk("auth/getUser", async (_, thunkAPI) => {
  try {
    const res = await api.get("/auth/user")
    return res.data
  } catch (error) {
    await thunkAPI.dispatch(logout())
    return thunkAPI.rejectWithValue(
      err.response?.data?.msg || "Session expired"
    )
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: token || null,
    loading: false,
    error: null,
    isAuthenticated: !!token,
  },
  reducers: {
    isLoading: (state) => {
      if (state.user) {
        state.loading = false
      } else {
        state.loading = true
      }
    },
    isLoadings: (state) => {
      state.loading = false
    },
    logout: (state) => {
      state.token = null
      state.user = null
      state.isAuthenticated = false
      state.error = null
      localStorage.removeItem("token")
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false
        state.error = null
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.isAuthenticated = true
        localStorage.setItem("token", action.payload.token)
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(getUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getUser.fulfilled, (state, { payload }) => {
        state.loading = false
        state.user = payload
        state.isAuthenticated = true
      })
      .addCase(getUser.rejected, (state, { payload }) => {
        state.loading = false
        state.error = payload
        state.user = null
        state.token = null
        state.isAuthenticated = false
        localStorage.removeItem("token")
      })
  },
})

export const { logout, clearError, isLoadings, isLoading } = authSlice.actions
export default authSlice.reducer
