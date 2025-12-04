import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config';

const GetData = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        const data = await fetch(`${API_BASE_URL}/products`);
        const res = await data.json();
        setProducts(res);
      } catch (error) {
        console.error('Error fetching', error);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  return (
    <div className="min-h-screen p-10">
      <div className="flex flex-col justify-center items-center mb-8">
        <h1 className="font-bold text-xl text-green-600">Get Data by using GET Method</h1>
      </div>
      {loading ? (
        <h2>Loading products...</h2>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div key={item.id} className="bg-white border-2 border-green-700 p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200">
              <h1 className='text-2xl font-bold text-green-500'>{item.name}</h1>
              <h1 className='font-bold pt-3 text-xl text-[#312241] '>₹{item.price}</h1>
              <h1 className='text-[#567]'>{item.description}</h1>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GetData;
