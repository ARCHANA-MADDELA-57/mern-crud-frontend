import { useState, useEffect } from 'react';
import axios from 'axios';

function SalesDashboard() {
  const [sales, setSales] = useState([]); // Stores your DB data
  const [search, setSearch] = useState(""); // Stores search text

  // 1. Fetch data from your backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/sales') // Change this to your backend URL
      .then(res => setSales(res.data))
      .catch(err => console.error(err));
  }, []);

  // 2. Filter data
  const filteredSales = sales.filter(item => 
    item.customer?.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      {/* Search Input */}
      <input 
        className="p-3 border rounded-lg w-full mb-6"
        placeholder="Search by customer email..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredSales.map(sale => (
          <div key={sale._id} className="bg-white p-6 shadow-lg rounded-xl border">
            <h2 className="text-xl font-bold">{sale.storeLocation}</h2>
            <p className="text-gray-600">Email: {sale.customer?.email}</p>
            <p className="text-sm">Satisfaction: {sale.customer?.satisfaction}/5</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SalesDashboard;