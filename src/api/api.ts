import axios from 'axios'
import type {User} from "../types/types.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";


const API_URL = import.meta.env.VITE_API_URL;

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    const response = await axios.get<User[]>(API_URL);
    return response.data;
});

export const createUser = createAsyncThunk("users/createUser", async (user: User) => {
    const response = await axios.post<User>(API_URL, user);
    return response.data;
});

export const updateUser = createAsyncThunk("users/updateUser", async (user: User) => {
    if (!user.id) throw new Error("ID is required");
    const response = await axios.put<User>(`${API_URL}/${user.id}`, user);
    return response.data;
});

export const deleteUser = createAsyncThunk("users/deleteUser", async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
})