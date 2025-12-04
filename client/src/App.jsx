import React, { useState } from 'react';
import GetData from './assets/components/GetData';
import CreateData from './assets/components/CreateData';
import UpdateData from './assets/components/UpdateData';
import DeleteData from './assets/components/DeleteData';

const App = () => {
  const [active, setActive] = useState('');

  const renderComponent = () => {
    switch (active) {
      case 'create':
        return <CreateData />;
      case 'get':
        return <GetData />;
      case 'update':
        return <UpdateData />;
      case 'delete':
        return <DeleteData />;
      default:
        return <p className="text-xl font-semibold text-gray-700 mt-6">Select an action to continue</p>;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 p-10">
      <div className="flex flex-col justify-center items-center mb-8">
        <h1 className="font-bold text-6xl text-[#964be5]">CRUD OPERATIONS</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center gap-6">
        <button onClick={() => setActive('create')} className="bg-blue-400 rounded-2xl p-2 font-bold text-lg text-white w-[200px]">Create Data</button>
        <button onClick={() => setActive('get')} className="bg-green-600 rounded-2xl p-2 font-bold text-lg text-white w-[200px]">Get Data</button>
        <button onClick={() => setActive('update')} className="bg-yellow-600 rounded-2xl p-2 font-bold text-lg text-white w-[200px]">Update Data</button>
        <button onClick={() => setActive('delete')} className="bg-rose-600 rounded-2xl p-2 font-bold text-lg text-white w-[200px]">Delete Data</button>
      </div>
      <div className="mt-10 flex justify-center">{renderComponent()}</div>
    </div>
  );
};

export default App;
