import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthStorage, getProfile, refreshAccessToken, User } from '../../api';

export interface AuthState {
  user: User | null;
  token: string | null;
  initialized: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  initialized: false,
  loading: false,
  error: null,
};

export const hydrateAuthAndProfile = createAsyncThunk(
  'auth/hydrateAndFetchProfile',
  async (_, { getState }) => {
    const state = getState() as { auth: AuthState };
    const token = state.auth.token;

    if (token) {
      const res = await getProfile(token);
      if (res.success && res.user) {
        return { token, user: res.user };
      }
    }

    // Silently restore session on page reload using the 3-day HttpOnly refresh cookie
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return { token: refreshed.token, user: refreshed.user };
    }

    return { token: null, user: null };
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.initialized = true;
      state.error = null;
    },
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.initialized = true;
      state.error = null;
      AuthStorage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateAuthAndProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(hydrateAuthAndProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(hydrateAuthAndProfile.rejected, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.error = (action.payload as string) || 'Authentication failed';
      });
  },
});

export const { setCredentials, setUser, setToken, logout } = authSlice.actions;
export default authSlice.reducer;
