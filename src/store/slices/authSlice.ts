// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { AuthState, AuthUser } from "../../types/auth.types";

// const getStoredUser = (): AuthUser | null => {
//   try {
//     const user = localStorage.getItem("kiszra-user");
//     return user ? JSON.parse(user) as AuthUser : null;
//   } catch {
//     localStorage.removeItem("kiszra-user");
//     return null;
//   }
// };

// const initialState: AuthState = {
//   user: getStoredUser(),
//   token: localStorage.getItem("kiszra-token"),
//   isAuthenticated: Boolean(
//     localStorage.getItem("kiszra-token") &&
//     localStorage.getItem("kiszra-user"),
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

//       localStorage.setItem("kiszra-token", action.payload.token);
//       localStorage.setItem(
//         "kiszra-user",
//         JSON.stringify(action.payload.user),
//       );
//     },

//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       state.isAuthenticated = false;

//       localStorage.removeItem("kiszra-token");
//       localStorage.removeItem("kiszra-user");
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
    const user = sessionStorage.getItem("kiszra-user");
    return user ? (JSON.parse(user) as AuthUser) : null;
  } catch {
    sessionStorage.removeItem("kiszra-user");
    return null;
  }
};

const initialState: AuthState = {
  user: getStoredUser(),
  token: sessionStorage.getItem("kiszra-token"),
  isAuthenticated: Boolean(
    sessionStorage.getItem("kiszra-token") &&
    sessionStorage.getItem("kiszra-user"),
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

      sessionStorage.setItem("kiszra-token", action.payload.token);
      sessionStorage.setItem(
        "kiszra-user",
        JSON.stringify(action.payload.user),
      );
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      sessionStorage.removeItem("kiszra-token");
      sessionStorage.removeItem("kiszra-user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;