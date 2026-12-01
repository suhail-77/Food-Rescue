import React, { useEffect, useState } from "react";
import {
  getDonations,
  addDonation,
  updateDonation,
  deleteDonation,
} from "../services/DonationApi";

const DonationsPage = () => {
  const [donations, setDonations] = useState([]);
  const [formData, setFormData] = useState({
    foodItem: "",
    donorEmail: "",
    category: "",
    quantityKg: "",
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const fetchDonations = async () => {
    try {
      setError("");
      const res = await getDonations();
      setDonations(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const payload = { ...formData, quantityKg: Number(formData.quantityKg) };
      if (editId) {
        await updateDonation(editId, payload);
        setEditId(null);
      } else {
        await addDonation(payload);
      }
      setFormData({ foodItem: "", donorEmail: "", category: "", quantityKg: "" });
      fetchDonations();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleEdit = (d) => {
    setEditId(d._id || d.id);
    setFormData({
      foodItem: d.foodItem,
      donorEmail: d.donorEmail,
      category: d.category,
      quantityKg: d.quantityKg,
    });
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteDonation(id);
      fetchDonations();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">{editId ? "Update Donation" : "Add Donation"}</h2>
      {error && <p className="text-red-600 text-xs">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-xs text-sm">
        <input type="text" name="foodItem" value={formData.foodItem} onChange={handleChange} placeholder="Food Item" required className="border-b border-gray-400 p-1 outline-none" />
        <input type="email" name="donorEmail" value={formData.donorEmail} onChange={handleChange} placeholder="Donor Email" required className="border-b border-gray-400 p-1 outline-none" />
        <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" required className="border-b border-gray-400 p-1 outline-none" />
        <input type="number" name="quantityKg" min="1" max="500" value={formData.quantityKg} onChange={handleChange} placeholder="Quantity (kg)" required className="border-b border-gray-400 p-1 outline-none" />
        <div className="flex gap-2 mt-1">
          <button type="submit" className="bg-blue-600 text-white px-3 py-1 text-xs">
            {editId ? "Update" : "Add"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setFormData({ foodItem: "", donorEmail: "", category: "", quantityKg: "" });
              }}
              className="bg-gray-300 px-3 py-1 text-xs"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <table className="table-auto border-collapse border border-gray-400 w-full text-xs">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-400 p-2 text-left">Food Item</th>
            <th className="border border-gray-400 p-2 text-left">Email</th>
            <th className="border border-gray-400 p-2 text-left">Category</th>
            <th className="border border-gray-400 p-2 text-left">Kg</th>
            <th className="border border-gray-400 p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {donations.map((d) => (
            <tr key={d._id || d.id}>
              <td className="border border-gray-400 p-2">{d.foodItem}</td>
              <td className="border border-gray-400 p-2">{d.donorEmail}</td>
              <td className="border border-gray-400 p-2">{d.category}</td>
              <td className="border border-gray-400 p-2">{d.quantityKg}</td>
              <td className="border border-gray-400 p-2 space-x-2">
                <button type="button" onClick={() => handleEdit(d)} className="text-blue-600 underline">Edit</button>
                <button type="button" onClick={() => handleDelete(d._id || d.id)} className="text-red-600 underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DonationsPage;
