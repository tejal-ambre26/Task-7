import React, { useState } from 'react';
import BillForm from './components/BillForm';
import BillPreview from './components/BillPreview';
import BillList from './components/BillList';
import { saveBill } from './api';

export default function App() {
  const [previewData, setPreviewData] = useState(null);

  const handlePreview = (data) => {
    // lightweight add transactionId & dates for preview
    setPreviewData({
      ...data,
      transactionId: `PREVIEW-${Date.now().toString().slice(-6)}`,
      purchaseDate: new Date().toISOString()
    });
  };

  const handleSave = async (payload) => {
    try {
      const saved = await saveBill(payload);
      alert('Bill saved: ' + saved.transactionId);
      setPreviewData(saved);
    } catch (err) {
      console.error(err);
      alert('Failed to save bill. Check backend is running.');
    }
  };

  const openSaved = (bill) => {
    setPreviewData(bill);
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Bill Generator</h2>
        <div className="small">Generate, preview, print & export bills</div>
      </div>

      <div className="grid">
        <div>
          <BillForm onPreview={handlePreview} onSave={handleSave} />
          <div style={{height:16}} />
          <BillList onOpen={openSaved} />
        </div>

        <div>
          <h4>Preview</h4>
          <BillPreview data={previewData} />
        </div>
      </div>
    </div>
  );
}
