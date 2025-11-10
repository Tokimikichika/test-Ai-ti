import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/user';
import { fetchUsers } from '../services/api';

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  selectedUser: User | null;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  searchTerm: '',
  selectedUser: null,
};

export const loadUsers = createAsyncThunk(
  'users/loadUsers',
  async (searchTerm?: string) => {
    const users = await fetchUsers(searchTerm);
    return users;
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load users';
      });
  },
});

export const { setSearchTerm, setSelectedUser } = usersSlice.actions;
export default usersSlice.reducer;

