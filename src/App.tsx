import React, { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import type { Product } from "./features/product/producsSlice";

const App: React.FC = () => {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  return (
    <div className="container">
      <h1 className="title">ABML REACT - REDUX</h1>
      <ProductForm editingProduct={editingProduct} setEditingProduct={setEditingProduct} />
      <ProductList setEditingProduct={setEditingProduct} />
    </div>
  );
};

export default App;
