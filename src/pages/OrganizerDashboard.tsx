import React, { useState } from "react";

const OrganizerDashboard: React.FC = () => {
  // State untuk berpindah antara tabel transaksi dan grafik statistik
  const [activeTab, setActiveTab] = useState<"transactions" | "stats">(
    "transactions",
  );

  // Data Simulasi untuk Grafik (Angka dalam persen untuk tinggi batang)
  const statsData = [
    { month: "JAN", height: "45%" },
    { month: "FEB", height: "75%" },
    { month: "MAR", height: "55%" },
    { month: "APR", height: "90%" },
    { month: "MAY", height: "65%" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* HEADER DASHBOARD */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Organizer Hub
            </h1>
            <p className="text-sm font-medium text-gray-500">
              Monitor your event sales and business growth
            </p>
          </div>
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            + Create New Event
          </button>
        </header>

        {/* TAB NAVIGASI (Pilih Antara Transactions atau Sales Stats) */}
        <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 w-fit mb-8">
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === "transactions"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === "stats"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Sales Stats
          </button>
        </div>

        {/* KONTEN UTAMA */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[450px]">
          {activeTab === "transactions" ? (
            /* TAMPILAN TABEL TRANSAKSI */
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                    <th className="pb-6">Customer Name</th>
                    <th className="pb-6">Event Name</th>
                    <th className="pb-6">Amount Paid</th>
                    <th className="pb-6">Payment Status</th>
                    <th className="pb-6">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="text-sm">
                    <td className="py-5 font-bold text-gray-900">
                      Andi Pratama
                    </td>
                    <td className="py-5 text-gray-600">Tech Innovators 2024</td>
                    <td className="py-5 font-black text-indigo-600">
                      Rp 250.000
                    </td>
                    <td className="py-5">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-[10px] font-bold">
                        WAITING PROOF
                      </span>
                    </td>
                    <td className="py-5">
                      <button className="text-indigo-600 font-bold hover:underline">
                        Review
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            /* TAMPILAN GRAFIK STATISTIK (INI YANG KAMU CARI) */
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-between items-center mb-10">
                <h4 className="text-xl font-black text-gray-800">
                  Monthly Sales Growth
                </h4>
                <div className="flex gap-4 text-[10px] font-bold text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-indigo-500 rounded-sm"></span>{" "}
                    Tickets Sold
                  </div>
                </div>
              </div>

              {/* AREA GRAFIK */}
              <div className="relative flex justify-between items-end h-64 w-full border-b-2 border-l-2 border-gray-100 px-6 pb-2 bg-gray-50/30 rounded-br-lg">
                {statsData.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center w-12 group h-full justify-end relative"
                  >
                    {/* BATANG GRAFIK - Menggunakan 'style' agar pasti muncul */}
                    <div
                      className="w-full bg-indigo-600 rounded-t-lg transition-all duration-1000 hover:bg-indigo-400 cursor-pointer shadow-lg shadow-indigo-100"
                      style={{ height: item.height, minHeight: "10px" }}
                    >
                      {/* Tooltip Angka saat di-hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-[10px] py-1 px-3 rounded-lg absolute -top-10 left-1/2 -translate-x-1/2 font-bold whitespace-nowrap shadow-xl z-10">
                        {item.height} Target Reached
                      </div>
                    </div>

                    {/* Label Nama Bulan */}
                    <span className="absolute -bottom-8 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>

              {/* KARTU INFO TAMBAHAN */}
              <div className="mt-20 grid grid-cols-2 gap-6">
                <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                  <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1">
                    Top Performance
                  </p>
                  <p className="text-xl font-black text-indigo-900">
                    April (90%)
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                    System Status
                  </p>
                  <p className="text-xl font-black text-gray-900 italic underline decoration-indigo-500">
                    Live Updating
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
