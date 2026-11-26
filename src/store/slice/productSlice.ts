import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  farmerId: number;
  farmer?: {
    id: number;
    name: string;
    email: string;
    phone?: string;
    location?: string;
  };
  name: string;
  slug: string;
  image: string;
  price: number;
  description: string;
}

export interface ProductState {
  items: Product[];
  currentProduct: Product | null;
  currentFarmer: any | null;
  farmerProducts: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  items: [],
  currentProduct: null,
  currentFarmer: null,
  farmerProducts: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to fetch products");
      }
      const data = await res.json();
      return data.products; // array of products
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPublicProducts = createAsyncThunk(
  "products/fetchPublicProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/products/public", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to fetch public products");
      }
      const data = await res.json();
      return data.products;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchProductBySlug = createAsyncThunk(
  "products/fetchProductBySlug",
  async (slug: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:3000/api/products/public/${slug}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to fetch product details");
      }
      const data = await res.json();
      return data.product;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchFarmerProfile = createAsyncThunk(
  "products/fetchFarmerProfile",
  async (farmerId: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:3000/api/users/farmer/${farmerId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to fetch farmer profile");
      }
      const data = await res.json();
      return data; // { farmer, products }
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (formData: FormData, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to add product");
      }
      const data = await res.json();
      return data.product; // Returns the new product
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async (
    updateParams: { id: number; formData: FormData },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch(`http://localhost:3000/api/products/${updateParams.id}`, {
        method: "PUT",
        credentials: "include",
        body: updateParams.formData,
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to update product");
      }
      const responseData = await res.json();
      return responseData.product; // Returns the updated product
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.message || "Failed to delete product");
      }
      const data = await res.json();
      return data.id; // Returns the deleted product ID
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch Public Products
      .addCase(fetchPublicProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPublicProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPublicProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch Product By Slug
      .addCase(fetchProductBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentProduct = null;
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch Farmer Profile
      .addCase(fetchFarmerProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentFarmer = null;
        state.farmerProducts = [];
      })
      .addCase(fetchFarmerProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.currentFarmer = action.payload.farmer;
        state.farmerProducts = action.payload.products;
      })
      .addCase(fetchFarmerProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Add Product
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading = false;
        // Insert new product at the beginning
        state.items.unshift(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update Product
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Delete Product
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(p => p.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default productSlice.reducer;
