import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

type User = {
  id?: number;
  role: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
};

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;

  // OTP
  otps: { email: string; verified?: boolean }[];
  otpLoading: boolean;
  otpError: string | null;

  // Registration
  registerLoading: boolean;
  registerError: string | null;

  // Login
  loginLoading: boolean;
  loginError: string | null;

  // Session
  sessionLoading: boolean;
  sessionError: string | null;
}

//========== Initial State =========
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,

  otps: [],
  otpLoading: false,
  otpError: null,

  registerLoading: false,
  registerError: null,

  loginLoading: false,
  loginError: null,

  sessionLoading: true,
  sessionError: null,
};

//================ THUNKS ===================

// Send OTP
export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (emailData: { email: string }, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emailData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Failed to send OTP");
      }

      return await res.json(); // could return { success: true }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Verify OTP and register
export const verifyOTP_And_Register = createAsyncThunk(
  "auth/verifyOTP_And_Register",
  async (
    data: { email: string; otp: string; name: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch(
        "http://localhost:3000/api/auth/verify-otp-register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "OTP verification failed");
      }

      return await res.json(); // could return { success: true }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Direct Register User
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (
    data: { name: string; email: string; password: string; role: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Registration failed");
      }

      return await res.json(); // { user: User }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Login User
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    credentials: { role: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Login failed");
      }

      return await res.json(); // { user: User }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Check Session
export const checkSession = createAsyncThunk(
  "auth/checkSession",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/me", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        cache: "no-store",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Session check failed");
      }

      return await res.json(); // { user: User }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Update Profile
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (
    data: { id: number; name: string; phone?: string; location?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("http://localhost:3000/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Profile update failed");
      }
      return await res.json(); // { user: User }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Change Password
export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (
    data: { id: number; currentPassword: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("http://localhost:3000/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Password update failed");
      }
      return await res.json();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Logout
export const logout = createAsyncThunk("auth/logout", async () => {
  await fetch("http://localhost:3000/api/auth/logout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });
});

//================ SLICE ===================
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // --- SEND OTP ---
    builder
      .addCase(sendOtp.pending, (state) => {
        state.otpLoading = true;
        state.otpError = null;
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.otpLoading = false;
        // store email from request instead of response
        state.otps.push({ email: action.meta.arg.email });
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.otpLoading = false;
        state.otpError = action.payload as string;
      });

    // --- VERIFY OTP & REGISTER ---
    builder
      .addCase(verifyOTP_And_Register.pending, (state) => {
        state.registerLoading = true;
        state.registerError = null;
      })
      .addCase(verifyOTP_And_Register.fulfilled, (state, action) => {
        state.registerLoading = false;
        const idx = state.otps.findIndex(
          (o) => o.email === action.meta.arg.email
        );
        if (idx !== -1) state.otps[idx].verified = true;
      })
      .addCase(verifyOTP_And_Register.rejected, (state, action) => {
        state.registerLoading = false;
        state.registerError = action.payload as string;
      });

    // --- DIRECT REGISTER ---
    builder
      .addCase(registerUser.pending, (state) => {
        state.registerLoading = true;
        state.registerError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.registerLoading = false;
        state.user = action.payload?.user ?? null;
        state.isAuthenticated = !!action.payload?.user;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.registerLoading = false;
        state.registerError = action.payload as string;
      });

    // --- LOGIN ---
    builder
      .addCase(loginUser.pending, (state) => {
        state.loginLoading = true;
        state.loginError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loginLoading = false;
        state.user = action.payload?.user ?? null;
        state.isAuthenticated = !!action.payload?.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginLoading = false;
        state.loginError = action.payload as string;
      });

    // --- CHECK SESSION ---
    builder
      .addCase(checkSession.pending, (state) => {
        state.sessionLoading = true;
        state.sessionError = null;
      })
      .addCase(checkSession.fulfilled, (state, action) => {
        state.sessionLoading = false;
        state.user = action.payload?.user ?? null;
        state.isAuthenticated = !!action.payload?.user;
      })
      .addCase(checkSession.rejected, (state, action) => {
        state.sessionLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.sessionError = action.payload as string;
      });

    // --- LOGOUT ---
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.isAuthenticated = false;
    });

    // --- UPDATE PROFILE ---
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      if (state.user && action.payload?.user) {
        state.user = action.payload.user;
      }
    });
  },
});

export default authSlice.reducer;
