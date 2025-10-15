import { createSlice } from "@reduxjs/toolkit"

const initialState = [];

const placedOrderSlice = createSlice({
    name: "placedItem",
    initialState,
    reducers: {
        add(state, action) {
            // Merge by table and name for uniqueness
            const existing = state.find(item => item.table === action.payload.table && item.name === action.payload.name);
            if (existing) {
                // If items is a number, sum; if array, sum lengths
                if (typeof existing.items === 'number' && typeof action.payload.items === 'number') {
                    existing.items += action.payload.items;
                } else if (Array.isArray(existing.items) && Array.isArray(action.payload.items)) {
                    existing.items = existing.items.concat(action.payload.items);
                }
                existing.time = action.payload.time;
                existing.order = action.payload.order;
                existing.payment = action.payload.payment;
            } else {
                state.push(action.payload);
            }
        },
        remove(state, action) {
            return state.filter(item => item.id != action.payload);
        },
    }
})

export const { add, remove } = placedOrderSlice.actions;
export const selectTotal = (state) => state.cart.reduce((total , item) => total + item.price , 0);
export default placedOrderSlice.reducer;