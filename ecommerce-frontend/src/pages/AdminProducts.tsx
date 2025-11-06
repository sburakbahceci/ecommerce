import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: 0, stock: 0 });

  useEffect(() => {
    axios.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addProduct = async () => {
    await axios.post("/products/add", newProduct);
    setProducts([...products, newProduct]);
    setNewProduct({ name: "", price: 0, stock: 0 });
  };

  return (
    <div>
      <h2 className="text-xl mb-4">Ürün Yönetimi</h2>
      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Ürün Adı" value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          className="border p-2" />
        <input type="number" placeholder="Fiyat" value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          className="border p-2" />
        <button onClick={addProduct} className="bg-green-500 text-white px-3 py-2 rounded">
          Ekle
        </button>
      </div>

      <ul>
        {products.map((p) => (
          <li key={p.id} className="border-b py-2 flex justify-between">
            <span>{p.name}</span>
            <span>${p.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
