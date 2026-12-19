// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { AuthState, AuthUser } from "../../types/auth.types";

// const getStoredUser = (): AuthUser | null => {
//   try {
//     const user = localStorage.getItem("kiszara-user");
//     return user ? JSON.parse(user) as AuthUser : null;
//   } catch {
//     localStorage.removeItem("kiszara-user");
//     return null;
//   }
// };

// const initialState: AuthState = {
//   user: getStoredUser(),
//   token: localStorage.getItem("kiszara-token"),
//   isAuthenticated: Boolean(
//     localStorage.getItem("kiszara-token") &&
//     localStorage.getItem("kiszara-user"),
//   ),
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,

//   reducers: {
//     setCredentials: (
//       state,
//       action: PayloadAction<{ user: AuthUser; token: string }>,
//     ) => {
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//       state.isAuthenticated = true;

//       localStorage.setItem("kiszara-token", action.payload.token);
//       localStorage.setItem(
//         "kiszara-user",
//         JSON.stringify(action.payload.user),
//       );
//     },

//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       state.isAuthenticated = false;

//       localStorage.removeItem("kiszara-token");
//       localStorage.removeItem("kiszara-user");
//     },
//   },
// });

// export const { setCredentials, logout } = authSlice.actions;

// export default authSlice.reducer;


//  new code sessionstorage wala 
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, AuthUser } from "../../types/auth.types";

const getStoredUser = (): AuthUser | null => {
  try {
    const user = sessionStorage.getItem("kiszara-user");
    return user ? (JSON.parse(user) as AuthUser) : null;
  } catch {
    sessionStorage.removeItem("kiszara-user");
    return null;
  }
};

const initialState: AuthState = {
  user: getStoredUser(),
  token: sessionStorage.getItem("kiszara-token"),
  isAuthenticated: Boolean(
    sessionStorage.getItem("kiszara-token") &&
    sessionStorage.getItem("kiszara-user"),
  ),
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;

      sessionStorage.setItem("kiszara-token", action.payload.token);
      sessionStorage.setItem(
        "kiszara-user",
        JSON.stringify(action.payload.user),
      );
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      sessionStorage.removeItem("kiszara-token");
      sessionStorage.removeItem("kiszara-user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;