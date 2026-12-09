import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { getDonationImage } from '../config/foodImages'

const CATEGORIES = ['Cooked Meals', 'Bakery & Bread', 'Fresh Produce', 'Packaged Dry Goods']

const DonationsPage = () => {
  const { user } = useAuth()
  const [donations, setDonations] = useState([])
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [editId, setEditId] = useState(null)
  const [formData, setFormData] = useState({
    foodItem: '',
    category: 'Cooked Meals',
    quantityKg: '',
    pickupAddress: '',
    description: '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api
      .get('/api/donations')
      .then((res) => setDonations(Array.isArray(res.data) ? res.data : []))
      .catch((err) => setError(err.response?.data?.message || err.message))
  }, [])

  const canCreate = user?.role === 'Donor' || user?.role === 'Admin'
  const canReserve = user?.role === 'NGO' || user?.role === 'Admin'

  const canModify = (d) =>
    user?.role === 'Admin' ||
    String(d.donorId?._id || d.donorId || '') === String(user?._id || user?.id || '')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setEditId(null)
    setFormData({
      foodItem: '',
      category: 'Cooked Meals',
      quantityKg: '',
      pickupAddress: '',
      description: '',
    })
  }

  const handleImproveWithAi = async () => {
    if (!formData.foodItem.trim()) {
      setError('Enter a food item name first.')
      return
    }
    setError('')
    try {
      const res = await api.post('/api/ai/improve-donation', {
        foodItem: formData.foodItem,
        category: formData.category,
        quantityKg: formData.quantityKg,
      })
      const s = res.data.suggestion
      if (s) {
        setFormData((prev) => ({
          ...prev,
          description: s.description || prev.description,
          category: CATEGORIES.includes(s.category) ? s.category : prev.category,
        }))
      }
    } catch (err) {
      setError(err.response?.data?.message || 'AI suggestion failed')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const payload = {
        ...formData,
        donorName: user?.name || 'Donor',
        donorEmail: user?.email || '',
        quantityKg: Number(formData.quantityKg),
      }
      if (editId) {
        const res = await api.put(`/api/donations/${editId}`, payload)
        setDonations((prev) => prev.map((d) => (d._id === editId ? res.data : d)))
      } else {
        const res = await api.post('/api/donations', payload)
        setDonations((prev) => [res.data, ...prev])
      }
      resetForm()
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (d) => {
    setEditId(d._id)
    setFormData({
      foodItem: d.foodItem || '',
      category: d.category || 'Cooked Meals',
      quantityKg: String(d.quantityKg || ''),
      pickupAddress: d.pickupAddress || '',
      description: d.description || '',
    })
  }

  const handleReserve = async (id) => {
    setError('')
    try {
      const res = await api.post(`/api/donations/${id}/reserve`)
      setDonations((prev) => prev.map((d) => (d._id === id ? res.data : d)))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this donation?')) return
    setError('')
    try {
      await api.delete(`/api/donations/${id}`)
      setDonations((prev) => prev.filter((d) => d._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const filtered = donations.filter((d) => {
    if (categoryFilter !== 'All' && d.category !== categoryFilter) return false
    if (search.trim() && !d.foodItem?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Donations</h1>
          <p className="text-sm text-gray-500">Manage surplus food listings ({donations.length} total)</p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {(canCreate || editId) && (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">
              {editId ? 'Update Donation' : 'Add Donation'}
            </h2>
            <button
              type="button"
              onClick={handleImproveWithAi}
              className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded font-medium"
            >
              Improve with RescueAI
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              name="foodItem"
              value={formData.foodItem}
              onChange={handleChange}
              placeholder="Food item name"
              required
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              name="quantityKg"
              type="number"
              min="1"
              max="500"
              value={formData.quantityKg}
              onChange={handleChange}
              placeholder="Quantity (kg)"
              required
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              name="pickupAddress"
              value={formData.pickupAddress}
              onChange={handleChange}
              placeholder="Pickup address"
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description or handling notes"
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded"
            >
              {saving ? 'Saving...' : editId ? 'Update Donation' : 'Add Donation'}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {/* Search and Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search food item..."
          className="border border-gray-300 bg-white rounded px-3 py-2 text-sm sm:w-64"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-300 bg-white rounded px-3 py-2 text-sm sm:w-52"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Donations Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center text-sm text-gray-500">
          No donations found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d) => (
            <div key={d._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
              <img
                src={getDonationImage(d)}
                alt={d.foodItem}
                className="w-full h-40 object-cover bg-gray-100"
              />
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm text-gray-800">{d.foodItem}</h3>
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      {d.status || 'Available'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{d.category} • {d.quantityKg} kg</p>
                  {d.description && <p className="text-xs text-gray-600">{d.description}</p>}
                  {d.pickupAddress && <p className="text-xs text-gray-500">Pickup: {d.pickupAddress}</p>}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 text-xs">
                  {canReserve && d.status === 'Available' && (
                    <button
                      type="button"
                      onClick={() => handleReserve(d._id)}
                      className="bg-emerald-700 text-white px-3 py-1 rounded font-medium"
                    >
                      Reserve
                    </button>
                  )}
                  {canModify(d) && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEdit(d)}
                        className="bg-gray-100 text-gray-800 px-3 py-1 rounded font-medium"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(d._id)}
                        className="bg-red-50 text-red-700 px-3 py-1 rounded font-medium"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DonationsPage
