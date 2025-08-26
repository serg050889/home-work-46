import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk(
    'example/fetchUsers',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) {
                throw new Error('Помилка при завантаженні даних');
            }
            return await response.json();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);