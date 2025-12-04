import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config';

const UpdateData = () => {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [updatedData, setUpdatedData] = useState({ name: '', price: '', description: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    const selectedProduct = products.find((p) => p.id === parseInt(id));
    if (selectedProduct) setUpdatedData(selectedProduct);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!selectedId) {
      setMessage('❌ Please select a product first.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/products/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        setMessage('✅ Product updated successfully!');
      } else {
        setMessage('❌ Failed to update product.');
      }
    } catch (error) {
      console.error(error);
      setMessage('❌ Something went wrong!');
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-yellow-600">Update Product</h2>
      <div className="mb-4">
        <label className="block font-semibold mb-1 text-gray-700">Select Product</label>
        <select
          value={selectedId}
          onChange={handleSelect}
          className="w-full border border-gray-300 p-2 font-bold text-[#e18d0e] rounded-lg"
        >
          <option value="">-- Select Product --</option>
          {products.map((p) => (
            <option className='font-semibold' key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      {selectedId && (
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={updatedData.name}
            onChange={handleChange}
            placeholder="Product name"
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="price"
            value={updatedData.price}
            onChange={handleChange}
            placeholder="Price"
            className="border p-2 rounded-lg"
          />
          <textarea
            name="description"
            value={updatedData.description}
            onChange={handleChange}
            placeholder="Description"
            className="border p-2 rounded-lg"
          />
          <button type="submit" className="bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition">
            Update Product
          </button>
        </form>
      )}
      {message && (
        <p className={`mt-4 text-center font-semibold ${message.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default UpdateData;
