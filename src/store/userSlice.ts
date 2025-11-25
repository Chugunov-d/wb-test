import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {User, UsersState} from "../types/types.ts";
import {createUser, deleteUser, fetchUsers, updateUser} from "../api/api.ts";

const initialState:UsersState = {
    users:[],
    loading: false,
    error: null,
}

const userSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers:{},
    extraReducers: (builder)=>{
        builder
            .addCase(fetchUsers.pending, state => { state.loading = true; state.error = null })
            .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message || null })
            .addCase(createUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.users.push(action.payload);
            })
            .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
                const index = state.users.findIndex(u => u.id === action.payload.id);
                if (index !== -1) state.users[index] = action.payload;
            })
            .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
                state.users = state.users.filter(u => u.id !== action.payload);
            });
    }
})

export default userSlice.reducer;