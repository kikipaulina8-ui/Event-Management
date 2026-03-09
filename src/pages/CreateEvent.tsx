import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import type { EventData } from "../App";

interface CreateEventProps {
  onAddEvent: (event: EventData) => void;
}

const CreateEvent: React.FC<CreateEventProps> = ({ onAddEvent }) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  // Bagian ini untuk menyimpan ketikan Anda sementara sebelum dikirim
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    location: "",
    date: "",
    price: "",
    description: ""
  });

  const handleGoBack = () => {
    navigate("/dashboard");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true); // Tampilkan pop up konfirmasi
  };

  const handleConfirmSave = () => {
    // 1. Ubah format tanggal (contoh: 2024-12-05 jadi DEC 05)
    const dateObj = new Date(formData.date);
    const month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const day = dateObj.getDate().toString().padStart(2, '0');

    // 2. Bungkus data ketikan Anda menjadi satu format EventData
    const newEvent: EventData = {
      id: Date.now(), // Buat ID unik acak
      title: formData.title,
      date: { month, day },
      category: formData.category.toUpperCase(),
      price: formData.price === "0" ? "Free" : `Rp ${parseInt(formData.price).toLocaleString('id-ID')}`,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", // Gambar default sementara
      location: formData.location,
      description: formData.description
    };

    // 3. Kirim data barunya ke App.tsx
    onAddEvent(newEvent);

    // 4. Tutup popup dan kembali ke Dashboard
    setShowConfirm(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 relative">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-20 gap-4">
            <button onClick={handleGoBack} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6 text-gray-900" />
            </button>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">Create New Event</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <form onSubmit={handleSubmit} className="space-y-8">

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">Basic Information</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Event Name</label>
                <input
                  type="text" name="title" required
                  value={formData.title} onChange={handleChange}
                  placeholder="e.g., Tech Innovators 2024"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Category</label>
                  <select name="category" required value={formData.category} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium arrival-none">
                    <option value="">Select Category</option>
                    <option value="music">Music & Concert</option>
                    <option value="conference">Conference</option>
                    <option value="workshop">Workshop</option>
                    <option value="comedy">Comedy</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Location</label>
                  <input
                    type="text" name="location" required
                    value={formData.location} onChange={handleChange}
                    placeholder="e.g., Gelora Bung Karno"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Start Date</label>
                  <input
                    type="date" name="date" required
                    value={formData.date} onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
                {/* Kita bisa mengabaikan End Date sementara agar simpel */}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">Ticketing & Capacity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Price (IDR)</label>
                <input
                  type="number" name="price" required min="0"
                  value={formData.price} onChange={handleChange}
                  placeholder="0 for free event"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-black text-gray-900 mb-6 border-b border-gray-100 pb-4">Event Details</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Event Description</label>
                <textarea
                  name="description" required rows={6}
                  value={formData.description} onChange={handleChange}
                  placeholder="Write a detailed description about your event..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button" onClick={handleGoBack}
              className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              Publish Event
            </button>
          </div>
        </form>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-6 mx-auto">
              <AlertCircle className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 text-center mb-2">Publish Event?</h3>
            <p className="text-gray-500 text-center mb-8 font-medium">
              Are you sure you want to publish this event? It will be visible to all users immediately.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                No, Review Again
              </button>
              <button
                onClick={handleConfirmSave}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
              >
                Yes, Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateEvent;
