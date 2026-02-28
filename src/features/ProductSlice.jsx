import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
export const getProducts = createAsyncThunk('product/getProducts' , async () => {
    const response = await axios.get('https://fakestoreapi.com/products')
    return response.data;
})
const initialState = {
    products : [],
    loading : false,
}

const ProductSlice = createSlice({
    name : "products",
    initialState,
    reducers : {},
    extraReducers : (builder) => {
        builder.addCase(getProducts.pending ,(state) => {
            state.loading = true;
        })
        .addCase(getProducts.fulfilled , (state , action) => {
            state.products = action.payload;
            state.loading = false;
            console.log(state.products)
        })
        .addCase(getProducts.rejected , (state) => {
            state.loading = false;
            alert("Error Occured");
        })
    }
})

export default ProductSlice.reducer;