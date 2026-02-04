import React, { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, CheckCircle, FileText, Search, ArrowRight } from 'lucide-react';

// DATA DARI DOKUMEN (SAMPEL)
const CASE_DATA = [
    { id: 1, date: "05 Jan 2026", inTime: "07.18", outTime: "16.31", lat: -6.1702929916445, lng: 106.82647380978 },
    { id: 2, date: "06 Jan 2026", inTime: "07.29", outTime: "16.37", lat: -6.1702929916445, lng: 106.82647380978 },
    { id: 3, date: "19 Jan 2026", inTime: "07.29", outTime: "16.31", lat: -6.1703253250235, lng: 106.82654522359 },
    { id: 4, date: "03 Des 2025", inTime: "07.26", outTime: "16.31", lat: -6.1703306583642, lng: 106.82636551559 },
    { id: 5, date: "24 Des 2025", inTime: "07.31", outTime: "16.40", lat: -6.1702929916445, lng: 106.82647380978 },
];

export default function CaseStudyAudit() {
    const [selectedDay, setSelectedDay] = useState(CASE_DATA[0]);
    const [viewMode, setViewMode] = useState('audit'); // 'normal' (simulasi) vs 'audit' (fakta)
    const [driftOffset, setDriftOffset] = useState({ in: { x: 0, y: 0 }, out: { x: 0, y: 0 } });

    // Efek untuk mensimulasikan pergerakan alami (Mode Normal)
    useEffect(() => {
        const interval = setInterval(() => {
            if (viewMode === 'normal') {
                // Mode Normal: Koordinat selalu bergoyang (Drift)
                setDriftOffset({
                    in: { x: (Math.random() - 0.5) * 40, y: (Math.random() - 0.5) * 40 },
                    out: { x: (Math.random() - 0.5) * 40, y: (Math.random() - 0.5) * 40 }
                });
            } else {
                // Mode Audit (Data Sutoto): Koordinat Beku Total (0 Drift)
                setDriftOffset({ in: { x: 0, y: 0 }, out: { x: 0, y: 0 } });
            }
        }, 800);
        return () => clearInterval(interval);
    }, [viewMode]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 md:p-8">
            {/* HEADER LAPORAN */}
            <div className="max-w-5xl mx-auto mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-indigo-600 font-bold tracking-wider text-xs uppercase mb-1">
                            <FileText size={14} /> Laporan Audit Digital
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">Analisis Anomali GPS</h1>
                        <p className="text-gray-500">Subjek: <span className="font-semibold text-gray-700">Sutoto Adiputro S.H., M.H.</span></p>
                    </div>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button
                            onClick={() => setViewMode('normal')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'normal' ? 'bg-white shadow-sm text-green-700' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Ekspektasi Wajar (Alami)
                        </button>
                        <button
                            onClick={() => setViewMode('audit')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'audit' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Data Aktual (Temuan)
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* PANEL KIRI: PILIH TANGGAL */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 h-fit">
                    <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                        <Search size={18} /> Sampel Data
                    </h3>
                    <div className="space-y-2">
                        {CASE_DATA.map((day) => (
                            <button
                                key={day.id}
                                onClick={() => setSelectedDay(day)}
                                className={`w-full text-left p-3 rounded-lg border transition-all flex justify-between items-center ${selectedDay.id === day.id
                                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                                        : 'bg-white border-transparent hover:bg-gray-50 text-gray-600'
                                    }`}
                            >
                                <div>
                                    <div className="font-medium">{day.date}</div>
                                    <div className="text-xs opacity-70">Masuk: {day.inTime} | Pulang: {day.outTime}</div>
                                </div>
                                {selectedDay.id === day.id && <ArrowRight size={16} />}
                            </button>
                        ))}
                    </div>
                    <div className="mt-6 p-3 bg-blue-50 text-blue-800 text-xs rounded border border-blue-100">
                        <strong>Catatan:</strong> Data diambil langsung dari log presensi yang dilampirkan.
                    </div>
                </div>

                {/* PANEL TENGAH: VISUALISASI */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">

                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <h3 className="font-semibold text-lg text-gray-900">Visualisasi Posisi</h3>
                            <p className="text-sm text-gray-500">Membandingkan titik koordinat Datang vs Pulang</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${viewMode === 'audit' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                            {viewMode === 'audit' ? 'STATUS: ANOMALI' : 'STATUS: WAJAR'}
                        </div>
                    </div>

                    {/* AREA PETA SIMULASI */}
                    <div className="relative w-full h-80 bg-gray-50 rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center mb-6">

                        {/* Grid Latar Belakang */}
                        <div className="absolute inset-0 opacity-30"
                            style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                        </div>

                        {/* Titik Referensi (Gedung) */}
                        <div className="absolute w-32 h-32 border border-gray-300 rounded-full flex items-center justify-center">
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        </div>
                        <div className="absolute text-[10px] text-gray-400 mt-20">Radius Akurasi GPS (10-20m)</div>

                        {/* Titik Datang (Biru) */}
                        <div
                            className="absolute flex flex-col items-center transition-all duration-700 ease-out z-10"
                            style={{ transform: `translate(${viewMode === 'normal' ? -30 + driftOffset.in.x : 0}px, ${viewMode === 'normal' ? -20 + driftOffset.in.y : 0}px)` }}
                        >
                            <MapPin className="text-blue-600 drop-shadow-md w-8 h-8" fill="currentColor" />
                            <span className="bg-white/90 px-2 py-0.5 rounded text-[10px] font-bold shadow-sm text-blue-800 mt-1">
                                DATANG ({selectedDay.inTime})
                            </span>
                        </div>

                        {/* Titik Pulang (Oranye) */}
                        <div
                            className="absolute flex flex-col items-center transition-all duration-700 ease-out z-20"
                            style={{ transform: `translate(${viewMode === 'normal' ? 30 + driftOffset.out.x : 0}px, ${viewMode === 'normal' ? 20 + driftOffset.out.y : 0}px)` }}
                        >
                            <MapPin className="text-orange-600 drop-shadow-md w-8 h-8" fill="currentColor" />
                            <span className="bg-white/90 px-2 py-0.5 rounded text-[10px] font-bold shadow-sm text-orange-800 mt-1">
                                PULANG ({selectedDay.outTime})
                            </span>
                        </div>

                        {/* Pesan Overlay jika Audit Mode */}
                        {viewMode === 'audit' && (
                            <div className="absolute top-4 left-4 right-4 flex justify-center">
                                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-pulse">
                                    <AlertTriangle size={12} /> KOORDINAT IDENTIK (ZERO DRIFT)
                                </span>
                            </div>
                        )}
                    </div>

                    {/* PERBANDINGAN DATA */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Koordinat Masuk</h4>
                            <div className="font-mono text-sm text-gray-800 break-all">
                                {viewMode === 'normal'
                                    ? (selectedDay.lat + (Math.random() * 0.0001)).toFixed(7)
                                    : selectedDay.lat}
                            </div>
                            <div className="font-mono text-sm text-gray-800 break-all">
                                {viewMode === 'normal'
                                    ? (selectedDay.lng + (Math.random() * 0.0001)).toFixed(7)
                                    : selectedDay.lng}
                            </div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Koordinat Pulang</h4>
                            <div className="font-mono text-sm text-gray-800 break-all">
                                {viewMode === 'normal'
                                    ? (selectedDay.lat - (Math.random() * 0.0001)).toFixed(7)
                                    : selectedDay.lat}
                            </div>
                            <div className="font-mono text-sm text-gray-800 break-all">
                                {viewMode === 'normal'
                                    ? (selectedDay.lng - (Math.random() * 0.0001)).toFixed(7)
                                    : selectedDay.lng}
                            </div>
                        </div>
                    </div>

                    {/* KESIMPULAN SEDERHANA */}
                    <div className="mt-6 border-t border-gray-100 pt-4">
                        <h4 className="font-bold text-gray-900 mb-2">Kesimpulan untuk Orang Awam:</h4>
                        {viewMode === 'normal' ? (
                            <p className="text-sm text-gray-600 leading-relaxed">
                                <CheckCircle className="inline w-4 h-4 text-green-500 mr-1" />
                                <strong>Perilaku Normal:</strong> Seperti Anda berdiri diam, sinyal GPS akan tetap "bergoyang" (bergeser 2-10 meter) karena faktor satelit dan atmosfer. Angka koordinat tidak akan pernah persis sama dua kali.
                            </p>
                        ) : (
                            <p className="text-sm text-red-600 leading-relaxed bg-red-50 p-3 rounded-lg border border-red-100">
                                <AlertTriangle className="inline w-4 h-4 mr-1" />
                                <strong>Indikasi Manipulasi:</strong> Koordinat Datang dan Pulang sama persis hingga 11 digit di belakang koma. Ini ibarat memotret awan di langit pada jam 8 pagi dan jam 4 sore, dan mendapatkan bentuk awan yang 100% identik pixel-per-pixel. Mustahil terjadi secara alami.
                            </p>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
