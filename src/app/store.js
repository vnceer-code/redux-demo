import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthSlice";
import productReducer from "../features/ProductSlice";

export const store = configureStore({
    reducer : {
        auth : authReducer ,
        products : productReducer
    }
})