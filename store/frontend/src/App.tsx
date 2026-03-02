import React, { useEffect, useState } from "react";
import { customers } from "./types";
import { getcustomers, createcustomers, updatecustomers, deletecustomers } from "./api";
import CustomerList from "./component/customerslist";

const App: React.FC = () => {
  const [customerData, setCustomerData] = useState<customers[]>([]);
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const data = await getcustomers();
      setCustomerData(data);
    } catch (error) {
      console.error("Error fetching customers", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleCreate = async () => {
  if (!fullName || !email || !phone) return alert("Please fill all fields");
  try {
    await createcustomers({ full_name: fullName, email, phone });
    setFullName(""); setEmail(""); setPhone("");
    fetchCustomers();
  } catch (error: any) {
    // This check prevents the "reading data" crash
    if (error.response) {
      console.error("Backend Error Data:", error.response.data);
      alert("Database Error: " + JSON.stringify(error.response.data));
    } else {
      console.error("Network/Server Error:", error.message);
      alert("Cannot connect to server. Is your Django running?");
    }
  }
};

  const handleUpdate = async (cust: customers) => {
    try {
      await updatecustomers(cust.id, cust);
      fetchCustomers();
    } catch (error) {
      console.error("Error updating customer", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deletecustomers(id);
      fetchCustomers();
    } catch (error) {
      console.error("Error deleting customer", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-blue-600 mb-8 text-center">Customer Management</h2>

        {/* Input Form */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="p-3 border rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="p-3 border rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="p-3 border rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          <button onClick={handleCreate} className="bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition">Add Customer</button>
        </div>

        {/* Data Table */}
        {loading ? <p className="text-center">Loading...</p> : (
          <CustomerList 
            customerData={customerData} 
            onUpdate={handleUpdate} 
            onDelete={handleDelete} 
          />
        )}
      </div>
    </div>
  );
};

export default App;