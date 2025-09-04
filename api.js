import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export const saveBill = (bill) => axios.post(`${API_BASE}/bills`, bill).then(r => r.data);
export const fetchBills = (q) => axios.get(`${API_BASE}/bills`, { params: { q } }).then(r => r.data);
export const fetchBillById = (id) => axios.get(`${API_BASE}/bills/${id}`).then(r => r.data);
