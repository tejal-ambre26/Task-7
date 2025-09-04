import React, { useState } from 'react';

export default function BillForm({ onPreview, onSave }) {
  const [buyer, setBuyer] = useState({ name:'', address:'', contact:'', email:'' });
  const [products, setProducts] = useState([{ name:'', qty:1, unitPrice:0, totalPrice:0 }]);
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const handleProductChange = (index, field, value) => {
    const copy = [...products];
    copy[index][field] = field === 'name' ? value : Number(value);
    copy[index].totalPrice = Number(copy[index].qty) * Number(copy[index].unitPrice || 0);
    setProducts(copy);
  };

  const addProduct = () => setProducts([...products, { name:'', qty:1, unitPrice:0, totalPrice:0 }]);
  const removeProduct = (i) => setProducts(products.filter((_, idx) => idx !== i));

  const subtotal = products.reduce((s, p) => s + (+p.totalPrice || 0), 0);

  const handlePreview = () => {
    onPreview({ buyer, products, subtotal, total: subtotal, paymentMethod });
  };

  const handleSave = async () => {
    const payload = { buyer, products, subtotal, total: subtotal, paymentMethod };
    await onSave(payload);
  };

  return (
    <div className="card">
      <h3>Enter Bill Details</h3>
      <div style={{ marginTop:8 }}>
        <label>Buyer Name
          <input value={buyer.name} onChange={e=>setBuyer({...buyer, name:e.target.value})} placeholder="Name" />
        </label>
        <label>Address
          <textarea value={buyer.address} onChange={e=>setBuyer({...buyer, address:e.target.value})} placeholder="Address" />
        </label>
        <div style={{ display:'flex', gap:8 }}>
          <label style={{flex:1}}>Contact
            <input value={buyer.contact} onChange={e=>setBuyer({...buyer, contact:e.target.value})} placeholder="Phone" />
          </label>
          <label style={{flex:1}}>Email
            <input value={buyer.email} onChange={e=>setBuyer({...buyer, email:e.target.value})} placeholder="Email" />
          </label>
        </div>
      </div>

      <hr style={{margin:'12px 0'}} />

      <h4>Products</h4>
      {products.map((p, i) => (
        <div className="product-row" key={i}>
          <input placeholder="Product name" value={p.name} onChange={e=>handleProductChange(i,'name',e.target.value)} />
          <input type="number" min="1" style={{width:80}} value={p.qty} onChange={e=>handleProductChange(i,'qty',e.target.value)} />
          <input type="number" min="0" style={{width:120}} value={p.unitPrice} onChange={e=>handleProductChange(i,'unitPrice',e.target.value)} />
          <div style={{width:100}} className="small">₹ {p.totalPrice.toFixed(2)}</div>
          <button onClick={()=>removeProduct(i)} style={{background:'#ef4444'}}>Remove</button>
        </div>
      ))}
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <button onClick={addProduct} type="button">Add Product</button>
        <div style={{marginLeft:'auto', alignSelf:'center'}}>Subtotal: <strong>₹ {subtotal.toFixed(2)}</strong></div>
      </div>

      <div style={{marginTop:12}}>
        <label>Payment Method
          <select value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)}>
            <option>Cash</option>
            <option>Card</option>
            <option>UPI</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <div className="actions">
        <button onClick={handlePreview}>Preview</button>
        <button onClick={handleSave}>Save to Server</button>
      </div>
    </div>
  );
}
