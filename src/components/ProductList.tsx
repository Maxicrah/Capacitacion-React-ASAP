import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../app/store";
import { deleteProduct, updateProduct } from "../features/product/producsSlice";
import { type Product } from "../features/product/producsSlice";
import ConfirmModal from "../pages/ConfirmModal";

interface ProductListProps {
  setEditingProduct?: React.Dispatch<React.SetStateAction<Product | null>>;
}

const ProductList: React.FC<ProductListProps> = () => {
  const products = useSelector((state: RootState) => state.products.products);
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState<number>(0); 

  const handleDelete = (id: number) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (selectedId !== null) {
      dispatch(deleteProduct(selectedId));
    }
    setShowModal(false);
    setSelectedId(null);
  };

  const startEdit = (id: number, name: string, price: number) => { 
    setEditId(id);
    setEditName(name);
    setEditPrice(price);
  };

  const confirmEdit = () => {
  if (editId !== null) {
    const productToUpdate = products.find(p => p.id === editId);
    if (productToUpdate) {
      dispatch(updateProduct({
        id: editId,
        SKU: productToUpdate.SKU, 
        name: editName,
        price: Number(editPrice), 
      }));
    }
    setEditId(null);
    setEditName("");
    setEditPrice(0);
  }
};


  return (
    <div className="container">
      <h2 className="title">Lista de Productos</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>SKU</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.SKU}</td>
              <td>
                {editId === p.id ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  p.name
                )}
              </td>
              <td>
                {editId === p.id ? (
                  <input
                    type="number" 
                    value={editPrice}
                    onChange={(e) => setEditPrice(Number(e.target.value))}
                  />
                ) : (
                  `$${p.price}`
                )}
              </td>
              <td>
                {editId === p.id ? (
                  <button className="btn confirm" onClick={confirmEdit}>
                    Guardar
                  </button>
                ) : (
                  <>
                    <button
                      className="btn edit"
                      onClick={() => startEdit(p.id, p.name, p.price)}
                    >
                      Modificar
                    </button>
                    <button
                      className="btn delete"
                      onClick={() => handleDelete(p.id)}
                    >
                      Eliminar
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && selectedId !== null && (
  <ConfirmModal
    message="¿Estás seguro de eliminar el producto?"
    onConfirm={confirmDelete}
    onCancel={() => setShowModal(false)}
  />
)}
    </div>
  );
};

export default ProductList;
