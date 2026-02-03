import React, { useState } from "react";
import "../index.css";

type Inventory = {
  id: number;
  prodName: string;
  unitPrice: number;
  quantity: number;
  itbis: number;
  subtotal: number;
  total: number;
};

export const PriceCalculator = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productQuantity, setProductQuantity] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [products, setProducts] = useState<Inventory[]>([]);

  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const unitPrice = Number(productPrice);
    const quantity = Number(productQuantity);
    if (!formValidations(unitPrice, quantity, productName)) return;

    if (editMode) {
      updateProduct(productName, quantity, unitPrice);
    } else {
      addProduct(unitPrice, quantity, productName);
    }
  };

  const formValidations = (
    unitPrice: number,
    quantity: number,
    prodName: string,
  ) => {
    if (!prodName.trim()) {
      showError("Debe de agregar un nombre de producto");
      return false;
    }

    if (isNaN(unitPrice) || unitPrice <= 0) {
      showError("El precio debe ser mayor a cero");
      return false;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      showError("La cantidad debe ser mayor a cero");
      return false;
    }

    return true;
  };

  const showError = (message: string) => {
    setError(message);
    setTimeout(() => setError(null), 2000);
  };

  const addProduct = (
    unitPrice: number,
    quantity: number,
    prodName: string,
  ) => {
    const { itbis, subtotal, total } = calculateTotals(unitPrice, quantity);

    const productsList = {
      id: Date.now(),
      prodName,
      unitPrice,
      quantity,
      subtotal,
      itbis,
      total,
    };

    const productListCopy = products.slice();
    productListCopy.push(productsList);
    setProducts(productListCopy);

    setProductName("");
    setProductQuantity("");
    setProductPrice("");
  };

  const calculateTotals = (price: number, quantity: number) => {
    const subtotal = price * quantity;
    const itbis = Number(subtotal * 0.18);
    const total = subtotal + itbis;

    return { itbis, subtotal, total };
  };

  const deleteProduct = (id: number) => {
    const productToDelete = products.filter((prod) => prod.id !== id);
    setProducts(productToDelete);
  };

  const editProduct = (id: number) => {
    const productToEdit = products.find((prod) => prod.id === id);
    if (!productToEdit) return;

    setProductName(productToEdit.prodName);
    setProductQuantity(productToEdit.quantity.toString());
    setProductPrice(productToEdit.unitPrice.toString());

    setEditMode(true);
    setEditId(id);
  };

  const updateProduct = (
    prodName: string,
    quantity: number,
    unitPrice: number,
  ) => {
    if (editId === null) return;

    const idx = products.findIndex((prod) => prod.id === editId);
    if (idx === -1) return;

    const { itbis, subtotal, total } = calculateTotals(unitPrice, quantity);

    const productsArrayCopy = products.slice();

    productsArrayCopy[idx] = {
      id: editId,
      prodName,
      unitPrice,
      quantity,
      itbis,
      subtotal,
      total,
    };

    setProducts(productsArrayCopy);
    setEditMode(false);
    setEditId(null);
    setProductName("");
    setProductPrice("");
    setProductQuantity("");
  };

  return (
    <>
      <div className="container">
        <div>
          <h1 className="mt-4">Ejercicio 2</h1>
          <p>
            {" "}
            Escribe un programa que lea de la entrada estándar el precio de un
            producto y muestre en la salida estándar el precio del producto al
            aplicarle el IVA.
          </p>
        </div>

        <form action="" className="form-action" onSubmit={handleSubmit}>
          <label htmlFor="" className="form-label fw-bold">
            Producto:{" "}
          </label>
          <input
            type="text"
            placeholder="nombre del producto"
            className="form-control"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <label htmlFor="" className="form-label fw-bold mt-1">
            Cantidad:{" "}
          </label>
          <input
            type="text"
            placeholder="cantidad del producto"
            className="form-control"
            value={productQuantity}
            onChange={(e) => setProductQuantity(e.target.value)}
          />

          <label htmlFor="" className="form-label fw-bold">
            Precio:{" "}
          </label>
          <input
            type="text"
            placeholder="precio del producto"
            className="form-control"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
          />

          <button className="btn btn-primary d-block mt-2 mx-auto">
            {editMode ? "Editar" : "Calcular"}
          </button>
        </form>

        {error && (
          <p className="bg-danger text-white rounded-3 text-center p-1 mt-2 fw-bold">
            {error}
          </p>
        )}

        <div className="result">
          <div className="p-2 mt-2">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="border border-primary mt-2 p-2 bg-light rounded"
              >
                <span>
                  <strong>Producto: </strong>
                  {prod.prodName}
                </span>
                <br></br>
                <span>
                  <strong>Precio: </strong>${prod.unitPrice}
                </span>
                <br></br>
                <span>
                  <strong>Cantidad: </strong>
                  {prod.quantity}
                </span>
                <br></br>
                <br></br>
                <span>
                  <strong>Subtotal: </strong>${prod.subtotal}
                </span>
                <br></br>
                <span>
                  <strong>ITBIS: </strong>
                  {prod.itbis.toFixed(2)}
                </span>
                <br></br>
                <span>
                  <strong>Total a pagar: </strong>${prod.total}
                </span>
                <div className="buttons">
                  <button
                    className="btn btn-success mt-2"
                    onClick={() => editProduct(prod.id)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger mt-2 mx-2"
                    onClick={() => deleteProduct(prod.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
