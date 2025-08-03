import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserProfile {
  id: string;
  user_name: string;
  email: string;
  login_count: number;
  last_login: string;
  role: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface MyProfileState {
  data: UserProfile | null;
}

const initialState: MyProfileState = {
  data: null,
};

const myProfileSlice = createSlice({
  name: "myProfile",
  initialState,
  reducers: {
    setMyProfile: (state, action: PayloadAction<UserProfile>) => {
      state.data = {
        ...action.payload,
        last_login: new Date().toISOString(),  
      }
    },

    updateMyProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.data) {
        state.data = { ...state.data, ...action.payload };
      }
    },
    clearMyProfile: (state) => {
      state.data = null;
    },
  },
});

export const { setMyProfile, updateMyProfile, clearMyProfile } = myProfileSlice.actions;
export default myProfileSlice.reducer;
