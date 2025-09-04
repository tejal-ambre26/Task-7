import React, { useEffect, useState } from 'react';
import { fetchBills } from '../api';

export default function BillList({ onOpen }) {
  const [q, setQ] = useState('');
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async (term='') => {
    setLoading(true);
    try {
      const res = await fetchBills(term);
      setBills(res);
    } catch (e) {
      console.error(e);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ load(); }, []);

  return (
    <div className="card">
      <h4>Saved Bills</h4>
      <div className="search-row">
        <input placeholder="Search by buyer or transaction id" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={()=>load(q)}>Search</button>
        <button onClick={()=>{ setQ(''); load(); }}>Reset</button>
      </div>

      {loading ? <div className="small">Loading...</div> : (
        <table className="table" style={{marginTop:8}}>
          <thead><tr><th>Transaction</th><th>Buyer</th><th>Date</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {bills.map(b=>(
              <tr key={b._id}>
                <td>{b.transactionId}</td>
                <td>{b.buyer?.name}</td>
                <td>{new Date(b.purchaseDate).toLocaleString()}</td>
                <td>₹ {b.total?.toFixed(2)}</td>
                <td><button onClick={()=>onOpen(b)}>Open</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
