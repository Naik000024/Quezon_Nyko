import React, { useState } from "react"; 
import { customers } from "../types";

interface CustomerProps {
    customerData: customers[];
    onUpdate: (customer: customers) => void;
    onDelete: (id: number) => void;
}

const CustomerList: React.FC<CustomerProps> = ({ customerData, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // States for editing
  const [editFullName, setEditFullName] = useState<string>("");
  const [editEmail, setEditEmail] = useState<string>("");
  const [editPhone, setEditPhone] = useState<string>("");

  const handleEdit = (cust: customers) => {
    setEditingId(cust.id);
    setEditFullName(cust.full_name);
    setEditEmail(cust.email);
    setEditPhone(cust.phone);
  };

  const handleSave = (cust: customers) => {
    onUpdate({
      ...cust,
      full_name: editFullName,
      email: editEmail,
      phone: editPhone,
    });
    setEditingId(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow divide-y divide-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Full Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {customerData.map((cust) => (
            <tr key={cust.id} className="hover:bg-gray-50">
              {editingId === cust.id ? (
                <>
                  <td className="px-6 py-3"><input value={editFullName} onChange={(e) => setEditFullName(e.target.value)} className="w-full p-2 border rounded" /></td>
                  <td className="px-6 py-3"><input value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full p-2 border rounded" /></td>
                  <td className="px-6 py-3"><input value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full p-2 border rounded" /></td>
                  <td className="px-6 py-3 text-center flex justify-center gap-2">
                    <button onClick={() => handleSave(cust)} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Save</button>
                    <button onClick={() => setEditingId(null)} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td className="px-6 py-3 text-sm">{cust.full_name}</td>
                  <td className="px-6 py-3 text-sm">{cust.email}</td>
                  <td className="px-6 py-3 text-sm">{cust.phone}</td>
                  <td className="px-6 py-3 text-center flex justify-center gap-2">
                    <button onClick={() => handleEdit(cust)} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Edit</button>
                    <button onClick={() => onDelete(cust.id)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;