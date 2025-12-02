import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DataTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/demouser") // backend Express
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <table className="min-w-full bg-white border border-gray-200">
        <thead className="bg-gray-200">
          <tr>
            <th className="text-left py-2 px-4 border-b">ID</th>
            <th className="text-left py-2 px-4 border-b">Provider</th>
            <th className="text-left py-2 px-4 border-b">Total_trx</th>
            <th className="text-left py-2 px-4 border-b">Total_transmitter</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">{user.id}</td>
              <td className="py-2 px-4 border-b">{user.provider}</td>
              <td className="py-2 px-4 border-b">{user.total_trx}</td>
              <td className="py-2 px-4 border-b">{user.total_transmitter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
