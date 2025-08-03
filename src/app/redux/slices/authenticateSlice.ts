 
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthenticateInterface {
    isAuthenticated: boolean,
    isLogin: boolean,
    
    
}

const initialState: AuthenticateInterface = {
    isAuthenticated: false,
    isLogin: false,
}

const authenticateSlice = createSlice({
    name: "Authenticate",
    initialState,
    reducers: {
        setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload;
        },
         setIsLogin: (state, action: PayloadAction<boolean>) => {
            state.isLogin = action.payload;
        },
    }
})
export const { setIsAuthenticated ,setIsLogin  } = authenticateSlice.actions;
export default authenticateSlice.reducer;