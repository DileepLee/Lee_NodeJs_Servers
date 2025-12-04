import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config';

const DeleteData = () => {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  const handleDelete = async () => {
    if (!selectedId) {
      setMessage('❌ Please select a product first.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/products/${selectedId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProducts(products.filter((p) => p.id !== parseInt(selectedId)));
        setSelectedId('');
        setMessage('✅ Product deleted successfully!');
      } else {
        setMessage('❌ Failed to delete product.');
      }
    } catch (error) {
      console.error(error);
      setMessage('❌ Something went wrong!');
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-rose-600">Delete Product</h2>
      <div className="mb-4">
        <label className="block font-semibold mb-1 text-gray-700">Select Product to Delete</label>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full border border-gray-300 text-red-500 font-bold p-2 rounded-lg"
        >
          <option value="">-- Select Product --</option>
          {products.map((p) => (
            <option className='font-semibold' key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleDelete}
        className="bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition w-full"
      >
        Delete Product
      </button>
      {message && (
        <p className={`mt-4 text-center font-semibold ${message.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default DeleteData;
