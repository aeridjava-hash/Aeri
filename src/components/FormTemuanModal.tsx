import React, { useState, useEffect } from 'react';
import {
  TemuanHarian,
  KategoriTemuan,
  TingkatKeparahan,
  User,
  ShiftItem,
  SubKategoriItem,
  DepartemenItem,
  LokasiItem,
} from '../types';
import {
  generateKodeTemuan,
  DEPARTEMEN_LIST,
  AREA_LIST,
} from '../utils/helpers';
import { X, ShieldAlert, Image, PlusCircle, Check, Users, Settings, Plus } from 'lucide-react';

interface FormTemuanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newTemuan: TemuanHarian) => void;
  users: User[];
  departemenList?: DepartemenItem[];
  lokasiList?: LokasiItem[];
  shiftList: ShiftItem[];
  subKategoriList: SubKategoriItem[];
  currentUser: User;
  onOpenMasterData?: (tab: 'users' | 'departemen' | 'lokasi' | 'shifts' | 'subKategori') => void;
}

const SAMPLE_PHOTO_PRESETS = [
  { label: 'Gudang / Storage', url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80' },
  { label: 'Lini Mesin / Pabrik', url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80' },
  { label: 'Panel Listrik / Utility', url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Forklift / Loading Dock', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' },
  { label: 'Laboratorium QC', url: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=600&q=80' },
];

export const FormTemuanModal: React.FC<FormTemuanModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  users,
  departemenList,
  lokasiList,
  shiftList,
  subKategoriList,
  currentUser,
  onOpenMasterData,
}) => {
  if (!isOpen) return null;

  const availableDepts = departemenList && departemenList.length > 0 ? departemenList.map(d => d.namaDepartemen) : DEPARTEMEN_LIST;
  const availableLocations = lokasiList && lokasiList.length > 0 ? lokasiList.map(l => l.namaLokasi) : AREA_LIST;

  const now = new Date();
  const defaultDate = now.toISOString().split('T')[0];
  const defaultTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const [kodeTemuan] = useState(generateKodeTemuan());
  const [tanggal, setTanggal] = useState(defaultDate);
  const [waktu, setWaktu] = useState(defaultTime);
  const [shift, setShift] = useState<string>(shiftList[0]?.namaShift || 'Shift 1 (07.00 - 15.00)');
  const [kategori, setKategori] = useState<KategoriTemuan>('kesalahan');

  // Sub-categories derived from subKategoriList
  const currentSubKategoriOptions = subKategoriList
    .filter((sk) => sk.kategori === kategori)
    .map((sk) => sk.namaSubKategori);

  const [subKategori, setSubKategori] = useState<string>(
    currentSubKategoriOptions[0] || 'Pelanggaran SOP / Prosedur'
  );

  const [tingkatKeparahan, setTingkatKeparahan] = useState<TingkatKeparahan>('sedang');
  const [departemen, setDepartemen] = useState(availableDepts[0]);
  const [lokasiArea, setLokasiArea] = useState(availableLocations[0]);

  // Employee Selection State
  const [selectedUserMode, setSelectedUserMode] = useState<'dropdown' | 'manual'>('dropdown');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [namaKaryawan, setNamaKaryawan] = useState('');
  const [jabatanKaryawan, setJabatanKaryawan] = useState('Staff Operasional');
  
  const [supervisiPembuat, setSupervisiPembuat] = useState(currentUser ? currentUser.fullName : 'Supervisor');
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [dampakRisiko, setDampakRisiko] = useState('');
  const [tindakanLangsung, setTindakanLangsung] = useState('');
  const [butuhKlarifikasi, setButuhKlarifikasi] = useState(true);
  const [lampiranFotoUrl, setLampiranFotoUrl] = useState('');

  // Default selection when category changes
  const handleKategoriChange = (newKategori: KategoriTemuan) => {
    setKategori(newKategori);
    const newOptions = subKategoriList
      .filter((sk) => sk.kategori === newKategori)
      .map((sk) => sk.namaSubKategori);

    if (newOptions.length > 0) {
      setSubKategori(newOptions[0]);
    } else {
      setSubKategori('Umum');
    }

    if (newKategori === 'kesalahan') {
      setButuhKlarifikasi(true);
    } else if (newKategori === 'kebaikan') {
      setButuhKlarifikasi(false);
    } else {
      setButuhKlarifikasi(true);
    }
  };

  // Handle User Dropdown Pick
  const handleSelectUserFromDb = (userId: string) => {
    setSelectedUserId(userId);
    if (userId === '__manual__') {
      setSelectedUserMode('manual');
      setNamaKaryawan('');
      return;
    }

    const found = users.find((u) => u.id === userId);
    if (found) {
      setSelectedUserMode('dropdown');
      setNamaKaryawan(found.fullName);
      setJabatanKaryawan(found.jabatan);
      setDepartemen(found.departemen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !deskripsi.trim() || !namaKaryawan.trim()) {
      alert('Harap lengkapi Judul, Deskripsi Temuan, dan Nama Karyawan.');
      return;
    }

    const nowIso = new Date().toISOString();
    const newTemuan: TemuanHarian = {
      id: `temuan-${Date.now()}`,
      kodeTemuan,
      tanggal,
      waktu,
      shift,
      kategori,
      subKategori,
      tingkatKeparahan: kategori === 'kebaikan' ? undefined : tingkatKeparahan,
      lokasiArea,
      departemen,
      namaKaryawan,
      jabatanKaryawan,
      supervisiPembuat,
      judul,
      deskripsi,
      dampakRisiko,
      tindakanLangsung,
      status: butuhKlarifikasi ? 'perlu_klarifikasi' : 'selesai',
      butuhKlarifikasi,
      lampiranFoto: lampiranFotoUrl ? [lampiranFotoUrl] : [],
      klarifikasiStaf: null,
      tanggapanSupervisi: null,
      riwayatAktivitas: [
        {
          id: `act-${Date.now()}`,
          waktu: `${tanggal} ${waktu}`,
          aktor: supervisiPembuat,
          peran: 'Supervisi',
          aksi: 'Membuat Temuan Harian',
          catatan: butuhKlarifikasi
            ? 'Pencatatan dibuat dan meminta klarifikasi staf'
            : 'Pencatatan dikonfirmasi langsung selesai',
        },
      ],
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    onSubmit(newTemuan);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">Pencatatan Temuan Harian Supervisi</h2>
              <p className="text-xs text-slate-400">
                Kode Registrasi Ref: <span className="font-mono text-blue-300">{kodeTemuan}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Section 1: Jenis Kategori Temuan */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              1. Pilih Kategori Temuan <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleKategoriChange('kesalahan')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                  kategori === 'kesalahan'
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-800 dark:text-rose-200 font-bold ring-2 ring-rose-500/30'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="text-sm">⚠️ Kesalahan</span>
                <span className="text-[10px] font-normal opacity-80">Pelanggaran / SOP / Defect</span>
              </button>

              <button
                type="button"
                onClick={() => handleKategoriChange('kebaikan')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                  kategori === 'kebaikan'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="text-sm">🌟 Kebaikan</span>
                <span className="text-[10px] font-normal opacity-80">Apresiasi / Inovasi / 5R</span>
              </button>

              <button
                type="button"
                onClick={() => handleKategoriChange('kejadian')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                  kategori === 'kejadian'
                    ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-800 dark:text-amber-200 font-bold ring-2 ring-amber-500/30'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="text-sm">⚡ Kejadian</span>
                <span className="text-[10px] font-normal opacity-80">Insiden / Near-Miss / Alat</span>
              </button>
            </div>
          </div>

          {/* Section 2: Tanggal, Waktu, Shift & Subkategori */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Tanggal
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Jam / Waktu
              </label>
              <input
                type="time"
                value={waktu}
                onChange={(e) => setWaktu(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Shift Kerja
                </label>
                {onOpenMasterData && (
                  <button
                    type="button"
                    onClick={() => onOpenMasterData('shifts')}
                    className="text-[10px] text-blue-500 hover:underline flex items-center gap-0.5"
                    title="Kelola Shift"
                  >
                    <Plus className="w-3 h-3" /> Edit
                  </button>
                )}
              </div>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium"
              >
                {shiftList.map((s) => (
                  <option key={s.id} value={s.namaShift}>
                    {s.namaShift}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Sub-Kategori
                </label>
                {onOpenMasterData && (
                  <button
                    type="button"
                    onClick={() => onOpenMasterData('subKategori')}
                    className="text-[10px] text-blue-500 hover:underline flex items-center gap-0.5"
                    title="Kelola Sub Kategori"
                  >
                    <Plus className="w-3 h-3" /> Edit
                  </button>
                )}
              </div>
              <select
                value={subKategori}
                onChange={(e) => setSubKategori(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium"
              >
                {currentSubKategoriOptions.length > 0 ? (
                  currentSubKategoriOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))
                ) : (
                  <option value="Umum">Umum / Lainnya</option>
                )}
              </select>
            </div>
          </div>

          {/* Section 3: Subjek Karyawan (Dari Database Pengguna) */}
          <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                2. Pilih Karyawan Terkait (Database Sistem) <span className="text-rose-500">*</span>
              </label>

              {onOpenMasterData && (
                <button
                  type="button"
                  onClick={() => onOpenMasterData('users')}
                  className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>+ Kelola Database Karyawan</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Dropdown User Database */}
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Pilih Karyawan / Staf
                </label>
                <select
                  value={selectedUserId}
                  onChange={(e) => handleSelectUserFromDb(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-900 dark:text-slate-100"
                >
                  <option value="">-- Pilih Karyawan Terdaftar dalam Database --</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.fullName} ({u.jabatan} - {u.departemen})
                    </option>
                  ))}
                  <option value="__manual__">+ Ketik Manual Nama Lain</option>
                </select>
              </div>

              {/* If manual mode chosen or fallback input */}
              {selectedUserMode === 'manual' && (
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Nama Karyawan (Ketik Manual)
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan nama lengkap karyawan..."
                    value={namaKaryawan}
                    onChange={(e) => setNamaKaryawan(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                    required
                  />
                </div>
              )}

              {/* Jabatan Auto / Manual */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Jabatan Karyawan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Operator Grinding"
                  value={jabatanKaryawan}
                  onChange={(e) => setJabatanKaryawan(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                />
              </div>

              {/* Departemen Auto / Manual */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Departemen
                </label>
                <select
                  value={departemen}
                  onChange={(e) => setDepartemen(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                >
                  {availableDepts.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Lokasi Area */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Lokasi / Area Spesifik Kejadian
                </label>
                {onOpenMasterData && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMasterData('lokasi');
                    }}
                    className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-medium"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Kelola Lokasi</span>
                  </button>
                )}
              </div>
              <select
                value={lokasiArea}
                onChange={(e) => setLokasiArea(e.target.value)}
                className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100"
              >
                {availableLocations.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Section 4: Tingkat Keparahan (If Kesalahan / Kejadian) */}
          {kategori !== 'kebaikan' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Tingkat Keparahan / Level Dampak
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'ringan', label: 'Ringan (Minor)', desc: 'Penyimpangan kecil' },
                  { id: 'sedang', label: 'Sedang (Moderate)', desc: 'Berpotensi tunda SOP' },
                  { id: 'berat', label: 'Berat (Major)', desc: 'Dampak K3/Kualitas' },
                  { id: 'kritis', label: 'Kritis (Critical)', desc: 'Bahaya langsung' },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setTingkatKeparahan(lvl.id as TingkatKeparahan)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      tingkatKeparahan === lvl.id
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 font-bold text-blue-900 dark:text-blue-200'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="text-xs">{lvl.label}</div>
                    <div className="text-[10px] opacity-75">{lvl.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section 5: Judul & Deskripsi Detail */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Judul Ringkas Temuan <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Contoh: Pengoperasian mesin grinding tanpa kacamata safety"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Deskripsi Detail Temuan Kejadian <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="Tuliskan fakta pengamatan harian secara objektif..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Potensi Dampak / Risiko
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Risiko iritasi/cedera mata akibat percikan"
                  value={dampakRisiko}
                  onChange={(e) => setDampakRisiko(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tindakan Langsung Di Lapangan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Diberikan teguran & kacamata safety langsung dipakai"
                  value={tindakanLangsung}
                  onChange={(e) => setTindakanLangsung(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Section 6: Lampiran Foto Preset */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Lampiran Foto Dokumen / Bukti (Opsional)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-2">
              {SAMPLE_PHOTO_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLampiranFotoUrl(preset.url)}
                  className={`p-1.5 rounded-lg border text-center transition-all ${
                    lampiranFotoUrl === preset.url
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 ring-2 ring-blue-500/40'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                  }`}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-12 object-cover rounded mb-1" />
                  <span className="text-[10px] text-slate-600 dark:text-slate-300 block truncate">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Atau masukkan URL foto khusus..."
              value={lampiranFotoUrl}
              onChange={(e) => setLampiranFotoUrl(e.target.value)}
              className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
            />
          </div>

          {/* Section 7: Supervisor Info & Submit */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              Pencatat: <strong className="text-slate-800 dark:text-slate-200">{supervisiPembuat}</strong>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                Simpan Catatan Temuan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
