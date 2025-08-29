import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct, type Product } from "../features/product/producsSlice";
import {  type AppDispatch } from "../app/store";
import "./ProductForm.css";

interface Props {
  editingProduct?: Product | null;
  setEditingProduct: (p: Product | null) => void;
}

const ProductForm: React.FC<Props> = ({ editingProduct, setEditingProduct }) => {
  const [SKU, setSKU] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (editingProduct) {
      setSKU(editingProduct.SKU);
      setName(editingProduct.name);
      setPrice(editingProduct.price);
    }
  }, [editingProduct]);

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (editingProduct) {
    dispatch(updateProduct({ id: editingProduct.id, SKU, name, price }));
    setEditingProduct(null);
  } else {
    dispatch(addProduct({ SKU, name, price }));
  }

  setSKU("");
  setName("");
  setPrice(0);
};


  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="SKU"
        value={SKU}
        onChange={(e) => setSKU(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Nombre del producto"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        required
      />
      <button type="submit">{editingProduct ? "Actualizar" : "Agregar"}</button>
    </form>
  );
};

export default ProductForm;
