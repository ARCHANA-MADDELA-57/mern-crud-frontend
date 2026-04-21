import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Ensure your backend is running and this URL matches
const API_URL = 'http://localhost:5000/api/sales';

function App() {
  const [sales, setSales] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [currentSale, setCurrentSale] = useState(null);
  const [formData, setFormData] = useState({
    storeLocation: '',
    customer: { email: '', age: '', gender: '' },
    purchaseMethod: '',
    couponUsed: false,
    items: []
  });

  useEffect(() => { fetchSales(); }, []);

  const fetchSales = async () => {
    try {
      const res = await axios.get(API_URL);
      setSales(res.data);
    } catch (err) { console.error("Error fetching sales:", err); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (currentSale) {
        await axios.put(`${API_URL}/${currentSale._id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setIsFormOpen(false);
      fetchSales();
    } catch (err) { alert("Error saving data. Check console."); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchSales();
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#333' }}>Sales Dashboard</h1>
        <button onClick={() => { setCurrentSale(null); setFormData({}); setIsFormOpen(true); }} 
                style={{ padding: '12px 24px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          + Add New Sale
        </button>
      </div>

      {/* Grid Layout (3 Columns) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {sales.map((sale) => (
          <div key={sale._id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #eee' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>{sale.storeLocation}</h2>
            <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
              <p><strong>Email:</strong> {sale.customer?.email}</p>
              <p><strong>Method:</strong> {sale.purchaseMethod}</p>
              <p><strong>Coupon:</strong> {sale.couponUsed ? "Yes" : "No"}</p>
              <p><strong>Items:</strong> {sale.items?.length || 0} items</p>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <button onClick={() => { setCurrentSale(sale); setIsDetailOpen(true); }} style={{ flex: 1, padding: '8px', cursor: 'pointer' }}>Details</button>
              <button onClick={() => { setCurrentSale(sale); setFormData(sale); setIsFormOpen(true); }} style={{ flex: 1, padding: '8px', cursor: 'pointer' }}>Edit</button>
              <button onClick={() => handleDelete(sale._id)} style={{ flex: 1, padding: '8px', cursor: 'pointer', color: 'red' }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {isDetailOpen && currentSale && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '500px', maxHeight: '80vh', overflowY: 'auto' }}>
            <h2>Sale Details</h2>
            <p><strong>Location:</strong> {currentSale.storeLocation}</p>
            <p><strong>Customer:</strong> {currentSale.customer?.email} (Age: {currentSale.customer?.age})</p>
            <h4 style={{ borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Items Purchased:</h4>
            {currentSale.items?.map((item, i) => (
              <div key={i} style={{ marginBottom: '5px' }}>
                {item.name} - Qty: {item.quantity} - Price: ${item.price?.$numberDecimal || item.price}
              </div>
            ))}
            <button onClick={() => setIsDetailOpen(false)} style={{ marginTop: '20px', width: '100%', padding: '10px' }}>Close</button>
          </div>
        </div>
      )}

      {/* Add/Edit Form Modal */}
      {isFormOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <form onSubmit={handleSave} style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '400px' }}>
            <h2>{currentSale ? 'Edit Sale' : 'Add New Sale'}</h2>
            <input placeholder="Store Location" value={formData.storeLocation || ''} onChange={e => setFormData({...formData, storeLocation: e.target.value})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} />
            <input placeholder="Customer Email" value={formData.customer?.email || ''} onChange={e => setFormData({...formData, customer: {...formData.customer, email: e.target.value}})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} />
            <input placeholder="Purchase Method" value={formData.purchaseMethod || ''} onChange={e => setFormData({...formData, purchaseMethod: e.target.value})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} />
            <label><input type="checkbox" checked={formData.couponUsed || false} onChange={e => setFormData({...formData, couponUsed: e.target.checked})} /> Coupon Used</label>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ flex: 1, padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>Save</button>
              <button type="button" onClick={() => setIsFormOpen(false)} style={{ flex: 1, padding: '10px' }}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;