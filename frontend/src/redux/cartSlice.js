import {createSlice} from '@reduxjs/toolkit';


const initialState = {
    cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
};


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existing = state.cartItems.find(item => item.productId === action.payload.productId);
            const maxQuantity = Number(action.payload.stock) > 0
                ? Number(action.payload.stock)
                : 99;
            if (existing) {
                existing.qty = Math.min(maxQuantity, (existing.qty || 1) + (action.payload.qty || 1));
                existing.stock = maxQuantity;
            } else {
                state.cartItems.push({
                    ...action.payload,
                    qty: Math.min(maxQuantity, Math.max(1, action.payload.qty || 1)),
                    stock: maxQuantity
                });
            }
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
        },
        updateCartQuantity: (state, action) => {
            const item = state.cartItems.find(
                cartItem => cartItem.productId === action.payload.productId
            );
            if (item) {
                const maxQuantity = Number(item.stock) > 0 ? Number(item.stock) : 99;
                item.qty = Math.min(maxQuantity, Math.max(1, action.payload.qty));
                localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
            }
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(item => item.productId !== action.payload);
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
        },
        clearCart: (state) => {
            state.cartItems = [];
            localStorage.setItem('cartItems', JSON.stringify([]));
        },
    },
});

export const {
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart
} = cartSlice.actions;
export default cartSlice.reducer;
