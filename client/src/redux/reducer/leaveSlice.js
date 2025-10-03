import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

import api from "../../utils/api"

// Async Thunks
export const fetchLeaves = createAsyncThunk(
  "leaves/fetchAll",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get("/leaves")
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const fetchLeaveById = createAsyncThunk(
  "leaves/fetchById",
  async (id, thunkAPI) => {
    try {
      const { data } = await api.get(`/leaves/${id}`)
      return data.leave
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const createLeave = createAsyncThunk(
  "leaves/create",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.post("/leaves", payload)
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const approveLeave = createAsyncThunk(
  "leaves/approve",
  async ({ id, note }, thunkAPI) => {
    try {
      const { data } = await api.put(`/leaves/${id}/approve`, {
        note,
      })
      return data.leave
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const rejectLeave = createAsyncThunk(
  "leaves/reject",
  async ({ id, approverId, note }, thunkAPI) => {
    try {
      const { data } = await api.put(`/leaves/${id}/reject`, {
        approverId,
        note,
      })
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

// Slice
const leaveSlice = createSlice({
  name: "leaves",
  initialState: {
    leaves: {},
    selectedLeave: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedLeave: (state) => {
      state.selectedLeave = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false
        state.leaves = action.payload
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch one
      .addCase(fetchLeaveById.fulfilled, (state, action) => {
        state.selectedLeave = action.payload
        state.loading = false
      })
      // Create
      .addCase(createLeave.fulfilled, (state, action) => {
        state.leaves.push(action.payload)
      })
      // Approve
      .addCase(approveLeave.fulfilled, (state, action) => {
        state.selectedLeave = action.payload
      })
      // Reject
      .addCase(rejectLeave.fulfilled, (state, action) => {
        state.selectedLeave = action.payload // ✅ update state
      })
  },
})

export const { clearSelectedLeave } = leaveSlice.actions
export default leaveSlice.reducer
