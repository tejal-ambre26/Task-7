import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function BillPreview({ data }) {
  const ref = useRef();

  if (!data) return <div className="card">No preview. Fill details and click Preview.</div>;

  const { buyer, products, subtotal, total, paymentMethod, transactionId, purchaseDate } = data;

  const downloadPDF = async () => {
    const element = ref.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = 190;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth, pdfHeight);
    pdf.save(`bill_${transactionId || Date.now()}.pdf`);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(`<html><head><title>Bill</title></head><body>${ref.current.innerHTML}</body></html>`);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(()=>printWindow.print(), 300);
  };

  return (
    <div>
      <div className="card bill-box" ref={ref} id="bill-to-print">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <div className="logo">My Company</div>
            <div className="small">Company Address line 1<br/>Phone: 000-000-000</div>
          </div>
          <div className="small footer-right">
            <div>Transaction ID: <strong>{transactionId || '—'}</strong></div>
            <div>Date: {purchaseDate ? new Date(purchaseDate).toLocaleString() : new Date().toLocaleString()}</div>
            <div>Payment: {paymentMethod}</div>
          </div>
        </div>

        <hr style={{margin:'12px 0'}} />
        <div>
          <strong>Buyer</strong>
          <div>{buyer?.name}</div>
          <div className="small">{buyer?.address}</div>
          <div className="small">Contact: {buyer?.contact} | Email: {buyer?.email}</div>
        </div>

        <table className="table" style={{marginTop:12}}>
          <thead>
            <tr><th>Product</th><th>Qty</th><th>Unit</th><th>Total</th></tr>
          </thead>
          <tbody>
            {products.map((p,i)=>(
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.qty}</td>
                <td>₹ {Number(p.unitPrice).toFixed(2)}</td>
                <td>₹ {Number(p.totalPrice).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
          <div style={{width:220}}>
            <div className="small">Subtotal</div>
            <div><strong>₹ {subtotal?.toFixed(2)}</strong></div>
            <div className="small">Total</div>
            <div><strong>₹ {total?.toFixed(2)}</strong></div>
          </div>
        </div>

        <hr style={{margin:'12px 0'}} />
        <div className="small">Thank you for your purchase.</div>
      </div>

      <div style={{marginTop:8}} className="actions">
        <button onClick={downloadPDF}>Download PDF</button>
        <button onClick={handlePrint}>Print</button>
      </div>
    </div>
  );
}
