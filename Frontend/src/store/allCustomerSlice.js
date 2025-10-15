
import { createSlice } from "@reduxjs/toolkit"

const initialState = [];


const allCustomerSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addAllCustomer(state, action) {
            // Merge customer data for the same phone (or tableNum if available)
            const existing = state.find(item => item.phone === action.payload.phone && item.tableNum === action.payload.tableNum);
            if (existing) {
                existing.items += action.payload.items;
                existing.date = action.payload.date;
                existing.payment = action.payload.payment;
                existing.order = action.payload.order;
            } else {
                state.push(action.payload);
            }
        },

        // remove(state, action) {
        //     return state.filter(item => item.id != action.payload);
        // },
        // removeAll(state, action){
        //     return state = [];
        // }
    }
})


export const { addAllCustomer } = allCustomerSlice.actions;
export default allCustomerSlice.reducer;
