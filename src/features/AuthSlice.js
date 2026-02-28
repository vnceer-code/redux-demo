import { createSlice } from "@reduxjs/toolkit";

const storedUser = localStorage.getItem("loggedinUser");
const initialState ={
    user : storedUser ? JSON.parse(storedUser) : null 
}

const AuthSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {
        login : (state , action) => {
            state.user = action.payload;
            localStorage.setItem("loggedinUser",JSON.stringify(state.user));
            alert("LoggedIn Successfully")
        },
        logout : (state) => {
            state.user = null
            localStorage.removeItem("loggedinUser");
            alert("LoggedOut Successfully")
        }

    }
})
export const {login ,logout}=  AuthSlice.actions;

export default AuthSlice.reducer;