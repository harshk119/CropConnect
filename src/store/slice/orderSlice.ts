import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3000/api/orders';

export interface OrderItem {
    id: number;
    product: {
        id: number;
        name: string;
        price: number;
        image: string;
        farmer: { name: string };
    };
    quantity: number;
    priceAtPurchase: number;
}

export interface Order {
    id: number;
    status: string;
    totalAmount: number;
    address: string;
    items: OrderItem[];
    createdAt: string;
    user: { name: string; email: string };
}

interface OrderState {
    orders: Order[];
    farmerOrders: Order[];
    loading: boolean;
    error: string | null;
}

const initialState: OrderState = {
    orders: [],
    farmerOrders: [],
    loading: false,
    error: null,
};

// Place order
export const placeOrder = createAsyncThunk(
    'orders/place',
    async (address: string, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/place`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ address }),
            });
            if (!res.ok) {
                const data = await res.json();
                return rejectWithValue(data.message || "Failed to place order");
            }
            const data = await res.json();
            return data.order;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Fetch customer orders
export const fetchCustomerOrders = createAsyncThunk(
    'orders/fetchCustomer',
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/customer`, {
                method: "GET",
                credentials: "include",
            });
            if (!res.ok) {
                const data = await res.json();
                return rejectWithValue(data.message || "Failed to fetch orders");
            }
            const data = await res.json();
            return data.orders;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Fetch farmer orders
export const fetchFarmerOrders = createAsyncThunk(
    'orders/fetchFarmer',
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/farmer`, {
                method: "GET",
                credentials: "include",
            });
            if (!res.ok) {
                const data = await res.json();
                return rejectWithValue(data.message || "Failed to fetch items");
            }
            const data = await res.json();
            return data.orders;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Update order status
export const updateOrderStatus = createAsyncThunk(
    'orders/updateStatus',
    async ({ orderId, status }: { orderId: number; status: string }, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/status/${orderId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ status }),
            });
            if (!res.ok) {
                const data = await res.json();
                return rejectWithValue(data.message || "Failed to update status");
            }
            const data = await res.json();
            return data.order;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const orderSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCustomerOrders.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCustomerOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(fetchCustomerOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchFarmerOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.farmerOrders = action.payload;
            })
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                const index = state.farmerOrders.findIndex(o => o.id === action.payload.id);
                if (index !== -1) {
                    state.farmerOrders[index] = action.payload;
                }
                const custIndex = state.orders.findIndex(o => o.id === action.payload.id);
                if (custIndex !== -1) {
                    state.orders[custIndex] = action.payload;
                }
            });


    },
});

export default orderSlice.reducer;
