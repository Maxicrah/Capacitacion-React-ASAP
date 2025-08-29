import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  SKU: string;
  name: string;
  price: number;
}

interface ProductState {
  products: Product[];
}

const initialState: ProductState = {
  products: [
    { id: 1, SKU: "00032", name: "Coca Cola x3l", price: 4800 },
    { id: 2, SKU: "00033", name: "Fernet Branca x450ml", price: 10500 },
    { id: 3, SKU: "00034", name: "Quilmes Stout x473ml", price: 1900 },
    { id: 4, SKU: "00035", name: "Vodka Sernova x750ml", price: 6500 },
    { id: 5, SKU: "00036", name: "Heineken x710ml", price: 4500 },
    { id: 6, SKU: "00037", name: "Norte x1l", price: 2500 },
    { id: 7, SKU: "00038", name: "Sprite x3l", price: 4500 }
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<Product, "id">>) => {
      const nextId =
        state.products.length > 0
          ? Math.max(...state.products.map(p => p.id)) + 1
          : 1;

      const newProduct: Product = {
        ...action.payload,
        id: nextId,
      };

      state.products.push(newProduct);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
  },
});

export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
