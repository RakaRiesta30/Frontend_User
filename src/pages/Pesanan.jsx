import React, { useState } from 'react';
import {
  Check, X, ArrowRight, Lightbulb, MapPin,
  Package, ClipboardList, Bell, User as UserIcon,
  Star, MessageSquare, Phone, Info, FileText,
  Truck, Archive, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { toast } from 'sonner';

const Pesanan = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    jenisPaket: '', beratEstimasi: '', totalPaket: '', catatan: '',
    pengirimNama: '', pengirimAlamat: '', pengirimPIC: '', pengirimTelp: '',
    penerimaNama: '', penerimaAlamat: '', penerimaPIC: '', penerimaTelp: '',
    kendaraan: '', agreed: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const nextStep = (targetStep) => {
    setStep(targetStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const prevStep = (targetStep) => {
    setStep(targetStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!formData.agreed) {
      toast.error('Anda harus menyetujui syarat dan ketentuan yang berlaku.');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('mpl_token');
      if (!token) {
        toast.error('Sesi Anda telah habis, silakan login kembali.');
        navigate('/masuk');
        return;
      }

      const payload = {
        jenisPaket: formData.jenisPaket,
        totalBerat: parseFloat(formData.beratEstimasi) || 0,
        totalPaket: parseInt(formData.totalPaket) || 0,
        namaPengirim: formData.pengirimNama,
        alamatAsal: formData.pengirimAlamat,
        picPengirim: formData.pengirimPIC,
        nomorTeleponPengirim: formData.pengirimTelp,
        namaPenerima: formData.penerimaNama,
        alamatTujuan: formData.penerimaAlamat,
        picPenerima: formData.penerimaPIC,
        nomorTeleponPenerima: formData.penerimaTelp,
        jenisKendaraan: formData.kendaraan,
        tipe: "Reguler",
        kapasitas: formData.kendaraan === 'Pickup' ? 720 : (formData.kendaraan === 'Truck' ? 4000 : 8000),
        catatanTambahan: formData.catatan
      };

      const response = await api.post('/order/create', payload);

      if (response.status === 200 || response.status === 201 || response.data?.code === 200) {
        toast.success('Pesanan berhasil dibuat!');
        setShowSuccessModal(true);
        if (onComplete) onComplete(response.data?.data);
      }

    } catch (error) {
      console.error("Error creating order:", error);
      const errorMessage = error.response?.data?.errors || error.response?.data?.message || "Gagal membuat pesanan, silakan cek kembali data Anda.";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep1 = () => (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">DETAIL BARANG</h1>
        <p className="text-gray-500">
          Lengkapi informasi spesifik mengenai muatan Anda untuk kalkulasi logistik yang akurat dan penanganan yang aman.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-l-[#F5BC00]">
          <label className="block text-xs font-bold text-yellow-500 mb-4 tracking-wider">
            JENIS PAKET
          </label>
          <input
            type="text"
            name="jenisPaket"
            value={formData.jenisPaket}
            onChange={handleInputChange}
            placeholder="Contoh : Ban"
            className="w-full bg-gray-200 text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
          />
        </div>

        <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100 flex flex-col justify-center focus-within:border-[#F5BC00] transition-colors duration-200">
          <label className="block text-xs font-bold text-gray-500 mb-2 tracking-wider">
            TOTAL BERAT ESTIMASI
          </label>
          <div className="flex items-end gap-2 mb-2">
            <input
              name="beratEstimasi"
              type="number"
              step="0.1"
              min="0"
              placeholder="0.00"
              value={formData.beratEstimasi}
              onChange={handleInputChange}
              className="text-5xl font-bold text-gray-900 bg-transparent border-b-2 border-transparent focus:border-b-gray-400 w-44 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-xl font-bold text-gray-400 mb-1">KG</span>
          </div>
          <div className="w-12 h-1 bg-[#F5BC00] mt-2"></div>
        </div>

        <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100 flex flex-col justify-center focus-within:border-[#F5BC00] transition-colors duration-200">
          <label className="block text-xs font-bold text-gray-500 mb-2 tracking-wider">
            TOTAL PAKET
          </label>
          <div className="flex items-end gap-2 mb-2">
            <input
              name="totalPaket"
              type="number"
              min="1"
              placeholder="0"
              value={formData.totalPaket}
              onChange={handleInputChange}
              className="text-5xl font-bold text-gray-900 bg-transparent border-b-2 border-transparent focus:border-b-gray-400 w-44 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-xl font-bold text-gray-400 mb-1">PCS</span>
          </div>
          <div className="w-12 h-1 bg-[#F5BC00] mt-2"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="relative h-64 rounded-2xl overflow-hidden bg-gray-800">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8c73875052?q=80&w=2070&auto=format&fit=crop"
            alt="Warehouse"
            className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute bottom-0 left-0 p-8">
            <p className="text-white text-xl font-semibold leading-snug">
              Pastikan kemasan sesuai standar keamanan industri.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <label className="block text-xs font-bold text-yellow-500 mb-4 tracking-wider">
            CATATAN TAMBAHAN / INSTRUKSI KHUSUS
          </label>
          <textarea
            name="catatan"
            value={formData.catatan}
            onChange={handleInputChange}
            placeholder="Contoh: Barang mudah pecah, jangan ditumpuk, atau instruksi handling lainnya..."
            className="w-full h-40 bg-gray-200 text-gray-800 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
          ></textarea>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 pt-8">
        <button
          onClick={() => navigate('/layanan')}
          className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-gray-900"
        >
          <X className="w-4 h-4" /> BATALKAN PESANAN
        </button>
        <button
          onClick={() => nextStep(2)}
          className="bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-semibold py-4 px-8 rounded-lg shadow-md transition-all"
        >
          LANJUT KE PENGIRIMAN
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Informasi Pengiriman</h1>
        <p className="text-gray-500">
          Tentukan titik jemput dan tujuan serta kontak operasional di lapangan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {/* Alamat Asal */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 bg-[#F5BC00] rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-900 tracking-wide">
                ALAMAT ASAL (TITIK JEMPUT)
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                  NAMA PENGIRIM / GUDANG
                </label>
                <input
                  type="text"
                  name="pengirimNama"
                  value={formData.pengirimNama}
                  onChange={handleInputChange}
                  placeholder="Contoh: Warehouse Jakarta Timur"
                  className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                  ALAMAT LENGKAP
                </label>
                <textarea
                  name="pengirimAlamat"
                  value={formData.pengirimAlamat}
                  onChange={handleInputChange}
                  placeholder="Masukkan alamat detail dan instruksi khusus..."
                  className="w-full h-24 bg-[#E5E7EB] text-gray-800 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                    PIC PENGIRIM
                  </label>
                  <input
                    type="text"
                    name="pengirimPIC"
                    value={formData.pengirimPIC}
                    onChange={handleInputChange}
                    placeholder="Nama kontak"
                    className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                    NOMOR TELEPON PENGIRIM
                  </label>
                  <input
                    type="tel"
                    name="pengirimTelp"
                    value={formData.pengirimTelp}
                    onChange={handleInputChange}
                    placeholder="+62 812..."
                    className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Alamat Tujuan */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 bg-gray-900 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-900 tracking-wide">
                ALAMAT TUJUAN (DESTINASI)
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                  NAMA PENERIMA / PERUSAHAAN
                </label>
                <input
                  type="text"
                  name="penerimaNama"
                  value={formData.penerimaNama}
                  onChange={handleInputChange}
                  placeholder="Contoh: PT Mitra Sejahtera"
                  className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                  ALAMAT LENGKAP
                </label>
                <textarea
                  name="penerimaAlamat"
                  value={formData.penerimaAlamat}
                  onChange={handleInputChange}
                  placeholder="Masukkan alamat detail tujuan..."
                  className="w-full h-24 bg-[#E5E7EB] text-gray-800 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                    PIC PENERIMA
                  </label>
                  <input
                    type="text"
                    name="penerimaPIC"
                    value={formData.penerimaPIC}
                    onChange={handleInputChange}
                    placeholder="Nama kontak"
                    className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 tracking-wider">
                    NOMOR TELEPON PENERIMA
                  </label>
                  <input
                    type="tel"
                    name="penerimaTelp"
                    value={formData.penerimaTelp}
                    onChange={handleInputChange}
                    placeholder="+62 856..."
                    className="w-full bg-[#E5E7EB] text-gray-800 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#F5BC00]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#FEF9C3] p-6 rounded-2xl border border-yellow-100">
            <div className="flex gap-3">
              <Lightbulb className="w-6 h-6 text-yellow-600 shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Tips Pengiriman</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Pastikan nomor telepon PIC aktif untuk mempermudah komunikasi driver saat penjemputan barang.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => nextStep(3)}
            className="w-full flex items-center justify-center gap-2 bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-bold py-4 px-6 rounded-xl shadow-md transition-all"
          >
            Lanjut ke Pilih Kendaraan <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => prevStep(1)}
            className="w-full flex items-center justify-center text-sm font-bold text-gray-900 hover:text-yellow-600 transition-colors"
          >
            Kembali ke Detail Barang
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => {
    const armadas = [
      {
        id: 'Pickup',
        name: 'Pickup',
        badge: 'PERKOTAAN',
        badgeColor: 'bg-blue-100 text-blue-600',
        capacity: '720 Kg',
        img: 'https://images.unsplash.com/photo-1559297434-fae8a10f6a98?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'Truck',
        name: 'Truck',
        badge: 'MENENGAH',
        badgeColor: 'bg-yellow-100 text-yellow-700',
        capacity: '4.000 Kg',
        img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'Fuso',
        name: 'Fuso',
        badge: 'BERAT',
        badgeColor: 'bg-red-100 text-red-600',
        capacity: '8.000 Kg',
        img: 'https://images.unsplash.com/photo-1610491462702-42e6cef64376?q=80&w=800&auto=format&fit=crop',
      },
    ];

    const handleSelectArmada = (id) => {
      setFormData((prev) => ({ ...prev, kendaraan: id }));
    };

    return (
      <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Pilih Armada Pengiriman</h1>
          <p className="text-gray-500">
            Sesuaikan kapasitas kendaraan dengan muatan logistik Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {armadas.map((armada) => {
            const isSelected = formData.kendaraan === armada.id;
            return (
              <div
                key={armada.id}
                className={`bg-white rounded-3xl p-6 shadow-sm border transition-all cursor-pointer ${isSelected ? 'border-l-4 border-[#F5BC00]' : 'border-gray-100 hover:border-gray-200'
                  }`}
                onClick={() => handleSelectArmada(armada.id)}
              >
                <div className="h-40 bg-gray-100 rounded-2xl mb-6 overflow-hidden">
                  <img src={armada.img} alt={armada.name} className="w-full h-full object-cover" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">{armada.name}</h3>
                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider mb-6 ${armada.badgeColor}`}>
                  {armada.badge}
                </span>

                <div className="flex items-center gap-2 mb-6">
                  <div className="w-4 h-4 bg-yellow-100 flex items-center justify-center rounded">
                    <div className="w-2 h-2 bg-[#F5BC00] rounded-sm"></div>
                  </div>
                  <p className="text-sm font-medium text-gray-600">
                    Kapasitas: <span className="font-bold text-gray-900">{armada.capacity}</span>
                  </p>
                </div>

                <button
                  type="button"
                  className={`w-full py-3 px-4 rounded-xl font-bold transition-all ${isSelected
                    ? 'bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white shadow-md'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  {isSelected ? 'TERPILIH' : 'Pilih Kendaraan'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border-t-4 border-[#F5BC00] p-6 mb-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
              KENDARAAN TERPILIH
            </p>
            <h3 className="text-2xl font-bold text-gray-900">{formData.kendaraan || '-'}</h3>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => prevStep(2)}
              className="flex-1 sm:flex-none px-6 py-3 text-sm font-bold text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Kembali
            </button>
            <button
              onClick={() => nextStep(4)}
              disabled={!formData.kendaraan}
              className="flex-1 sm:flex-none bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Lanjut ke Tinjauan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Informasi Standar Operasional</h3>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              Setiap armada kami dilengkapi dengan GPS tracking real-time dan driver profesional yang tersertifikasi untuk menangani berbagai jenis muatan.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5BC00]"></div>
                Layanan Bongkar Muat Tersedia
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5BC00]"></div>
                Asuransi Perjalanan Hingga IDR 100jt
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5BC00]"></div>
                E-Receipt & Faktur Pajak Otomatis
              </li>
            </ul>
          </div>

          <div className="bg-[#F5F5F5] rounded-3xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold text-gray-900 mb-3">Butuh Armada Khusus?</h4>
              <p className="text-sm text-gray-600 mb-8 leading-relaxed max-w-sm">
                Kami juga menyediakan solusi logistik untuk muatan industri besar seperti Wingbox atau Trailer dengan sistem kontrak.
              </p>
              <button className="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold py-3 px-6 rounded-lg uppercase tracking-wider transition-colors">
                HUBUNGI SALES
              </button>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border-8 border-gray-200 rounded-2xl opacity-50"></div>
          </div>
        </div>
      </div>
    );
  };

  const renderStep4 = () => (
    <div className="max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Ringkasan Pengiriman</h1>
        <p className="text-gray-500">
          Mohon periksa kembali seluruh informasi di bawah ini sebelum mengonfirmasi pesanan logistik Anda. Pastikan detail armada dan rute sudah sesuai.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border-l-4 border-[#F5BC00] mb-6 relative">
        <div className="absolute top-8 right-8 bg-[#F5BC00] text-white text-xs font-bold px-3 py-1.5 rounded uppercase">
          Manifest ID: #LOG-8829
        </div>

        <h3 className="text-xs font-bold text-gray-400 tracking-widest mb-6">INFORMASI PELANGGAN</h3>

        <div className="grid grid-cols-2 gap-8 mb-10 border-b border-gray-100 pb-10">
          <div>
            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Nama Pengirim / Gudang</p>
            <p className="text-lg font-bold text-gray-900 mb-4">{formData.pengirimNama || '-'}</p>

            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">PIC Pengirim</p>
            <p className="font-bold text-gray-900 mb-4">{formData.pengirimPIC || '-'}</p>

            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Nomor Telepon Pengirim</p>
            <p className="font-bold text-gray-900">{formData.pengirimTelp || '-'}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Nama Penerima / Gudang</p>
            <p className="text-lg font-bold text-gray-900 mb-4">{formData.penerimaNama || '-'}</p>

            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">PIC Penerima</p>
            <p className="font-bold text-gray-900 mb-4">{formData.penerimaPIC || '-'}</p>

            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider uppercase">Nomor Telepon Penerima</p>
            <p className="font-bold text-gray-900">{formData.penerimaTelp || '-'}</p>
          </div>
        </div>

        <h3 className="text-xs font-bold text-gray-400 tracking-widest mb-4">INFORMASI MUATAN</h3>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Paket Logistik</h2>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-[#F8F9FA] p-5 rounded-2xl">
            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider">TOTAL BERAT</p>
            <p className="text-xl font-bold text-gray-900">{formData.beratEstimasi || '0'} <span className="text-sm font-normal">KG</span></p>
          </div>
          <div className="bg-[#F8F9FA] p-5 rounded-2xl">
            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider">JENIS PAKET</p>
            <p className="text-xl font-bold text-gray-900">{formData.jenisPaket || '-'}</p>
          </div>
          <div className="bg-[#F8F9FA] p-5 rounded-2xl">
            <p className="text-xs font-bold text-gray-500 mb-1 tracking-wider">TOTAL PAKET</p>
            <p className="text-xl font-bold text-gray-900">{formData.totalPaket || '0'} <span className="text-sm font-normal">PAKET</span></p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden shrink-0">
            <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop" alt="Kendaraan" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{formData.kendaraan || 'Belum Dipilih'}</h3>
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <span className="w-3 h-3 bg-[#F5BC00] inline-block rounded-sm"></span> Armada Pilihan
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h3 className="text-[14px] font-bold text-gray-600 tracking-widest mb-8 uppercase">RUTE PENGIRIMAN</h3>
          <div className="relative pl-10">
            <div className="absolute left-[11px] top-6 bottom-10 w-[2px] border-l-[2px] border-dashed border-gray-300"></div>

            <div className="mb-10 relative">
              <div className="absolute -left-[40px] top-1 w-6 h-6 border-[3px] border-[#F5BC00] bg-white rounded-full flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-[#F5BC00] rounded-full"></div>
              </div>
              <p className="text-xs font-bold text-[#F5BC00] mb-2 tracking-wider uppercase">TITIK MUAT</p>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{formData.pengirimNama || 'Alamat Asal'}</h4>
              <p className="text-base text-gray-500">{formData.pengirimAlamat || '-'}</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[42px] top-1 w-7 h-7 bg-[#F5BC00] text-white flex items-center justify-center rounded-full z-10">
                <MapPin className="w-4 h-4 text-white" fill="white" />
              </div>
              <p className="text-xs font-bold text-[#F5BC00] mb-2 tracking-wider uppercase">TITIK BONGKAR</p>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{formData.penerimaNama || 'Alamat Tujuan'}</h4>
              <p className="text-base text-gray-500">{formData.penerimaAlamat || '-'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col">
          <div className="border border-gray-100 rounded-2xl p-6 flex items-start gap-4 mb-10 flex-1">
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleInputChange}
              className="mt-1 w-5 h-5 text-[#F5BC00] rounded focus:ring-[#F5BC00] border-gray-300 cursor-pointer transition-colors"
            />
            <p className="text-[15px] text-gray-500 leading-relaxed font-medium">
              Saya menyatakan bahwa seluruh informasi di atas adalah benar dan saya menyetujui <br className="hidden sm:block" />
              <span className="text-[#F5BC00] font-bold cursor-pointer">Syarat & Ketentuan</span> pengiriman Mandiri Perkasa Logistics.
            </p>
          </div>

          <div className="flex gap-4 h-[140px]">
            <button
              onClick={() => prevStep(3)}
              disabled={isSubmitting}
              className="flex-1 bg-white border border-gray-200 text-gray-900 text-[17px] font-bold rounded-2xl hover:bg-gray-50 transition-colors flex items-center justify-center disabled:opacity-50"
            >
              Kembali
            </button>
            <button
              onClick={handleSubmit} // 🌟 Pastikan memanggil handleSubmit, bukan fungsi lama handleSubmitOrder
              disabled={!formData.agreed || isSubmitting}
              className="flex-1 bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-bold rounded-2xl shadow-lg transition-all flex flex-col items-center justify-center disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="text-[17px] leading-tight animate-pulse">MEMPROSES...</span>
              ) : (
                <>
                  <span className="text-[17px] leading-tight">KONFIRMASI</span>
                  <span className="text-[17px] leading-tight">BUAT PESANAN</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F7F9] py-10 px-4 sm:px-6 lg:px-8 w-full">
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-12 max-w-md w-full mx-4 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full border-4 border-green-500 flex items-center justify-center bg-green-50">
              <Check className="w-12 h-12 text-green-500" strokeWidth={3} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Pesanan Berhasil di Buat</h2>
            <p className="text-gray-500 mb-8">Tunggu Verifikasi Admin</p>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                setFormData({
                  jenisPaket: '', beratEstimasi: '', totalPaket: '', catatan: '',
                  pengirimNama: '', pengirimAlamat: '', pengirimPIC: '', pengirimTelp: '',
                  penerimaNama: '', penerimaAlamat: '', penerimaPIC: '', penerimaTelp: '',
                  kendaraan: '', agreed: false,
                });
                setStep(1);
                if (onComplete) onComplete();
              }}
              className="text-gray-400 hover:text-gray-600 text-sm font-semibold"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ProgressBar = ({ currentStep }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm mb-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-[40px] right-[40px] top-5 h-2 bg-gray-200 rounded-full z-0"></div>
        <div
          className="absolute left-[40px] top-5 h-2 bg-[#F5BC00] rounded-full z-0 transition-all duration-500"
          style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? 'calc(50% - 40px)' : 'calc(100% - 80px)' }}
        ></div>

        {[
          { step: 1, label: 'VERIFIKASI' },
          { step: 2, label: 'PENGANTARAN' },
          { step: 3, label: 'SELESAI' },
        ].map((item) => {
          const isCompleted = currentStep > item.step;
          const isActive = currentStep === item.step;
          return (
            <div key={item.step} className="relative z-10 flex flex-col items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors
                ${isCompleted || isActive ? 'bg-[#F5BC00] text-white' : 'bg-gray-200 text-gray-500'}`}>
                {isCompleted ? <Check className="w-5 h-5" /> : item.step}
              </div>
              <span className={`text-xs font-bold tracking-wider ${isActive ? 'text-[#F5BC00]' : 'text-gray-500'}`}>
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// KOMPONEN: PESANAN BERLANGSUNG (FETCHING LIVE DATA)
// ============================================================================
const PesananBerlangsung = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);
  const [reviewText, setReviewText] = useState('');

  // Ambil data pesanan aktif (PENDING / PROSES) dari Back-End
  useEffect(() => {
    const fetchActiveOrders = async () => {
      try {
        // Tembak endpoint view status sesuai permintaanmu
        const response = await api.get('/order/view/PENDING');
        // Unboxing standar format response data BE
        const resultData = response.data.data || response.data;

        // Pastikan tipenya array sebelum di-save ke state
        setOrders(Array.isArray(resultData) ? resultData : (resultData ? [resultData] : []));
      } catch (error) {
        console.error("Gagal mengambil data pesanan aktif:", error);
        toast.error("Gagal memuat status pesanan terbaru.");
      } finally {
        setLoading(false);
      }
    };

    fetchActiveOrders();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#F5BC00]"></div>
      </div>
    );
  }

  // Jika tidak ada pesanan pending/berlangsung
  if (orders.length === 0) {
    return (
      <div className="text-center p-12 bg-white rounded-3xl shadow-sm max-w-4xl mx-auto flex flex-col items-center">
        <Package className="w-20 h-20 text-gray-200 mb-4" />
        <h3 className="text-xl font-bold text-gray-900 mb-1">Tidak Ada Pesanan Aktif</h3>
        <p className="text-gray-500 text-sm">Seluruh paket logistik Anda telah selesai atau belum dibuat.</p>
      </div>
    );
  }

  // Mengambil item pertama untuk ditampilkan status detailnya di tracker stepper
  const currentOrder = orders[0];

  // Logic mapping status teks dari BE ke nomor step Progress Bar (1, 2, atau 3)
  // Sesuaikan string ini dengan nilai string enum asli dari Back-End timmu
  const getStatusStep = (status) => {
    if (!status || status === 'PENDING') return 1;
    if (status === 'DIANTAR' || status === 'PROSES') return 2;
    if (status === 'SELESAI') return 3;
    return 1;
  };

  const statusStep = getStatusStep(currentOrder.status || 'PENDING');

  return (
    <div className="animate-in fade-in duration-500 relative">
      <ProgressBar currentStep={statusStep} />

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Step 1: Verifikasi */}
        {statusStep === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1 uppercase">Order ID / Jenis</p>
                    <h2 className="text-2xl font-bold text-gray-900">#{currentOrder.id || 'MANIFEST-ID'}</h2>
                  </div>
                  <div className="bg-[#F5BC00]/10 text-[#F5BC00] border border-[#F5BC00]/20 px-4 py-2 rounded-full text-sm font-bold w-max">
                    {currentOrder.status || 'Menunggu Verifikasi'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1 uppercase">Detail Barang</p>
                    <p className="font-bold text-gray-900 text-lg">{currentOrder.jenisPaket || '-'}</p>
                    <p className="text-sm text-gray-500 mt-2">Total Berat: {currentOrder.totalBerat || 0} Kg | {currentOrder.totalPaket || 0} Paket</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1 uppercase">Tujuan Pengiriman</p>
                    <p className="font-bold text-gray-900 text-lg">{currentOrder.namaPenerima || '-'}</p>
                    <p className="text-sm text-gray-500 mt-2">{currentOrder.alamatTujuan || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F8F9FA] p-6 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-gray-900 text-lg">Informasi Pesanan</h3>
                  <Info className="w-5 h-5 text-[#F5BC00]" />
                </div>
                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-500 mb-1 uppercase">Nama Pengirim</p>
                    <p className="font-bold text-gray-900 text-sm">{currentOrder.namaPengirim || '-'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-500 mb-1 uppercase">Metode Layanan</p>
                    <p className="font-bold text-gray-900 text-sm">{currentOrder.tipe || 'Reguler'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-500 mb-1 uppercase">Status Saat Ini</p>
                    <p className="font-bold text-[#F5BC00] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F5BC00]"></span> Verifikasi Admin
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 border-2 border-dashed border-[#F5BC00] bg-white p-10 rounded-2xl text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-[#F5BC00]/10 rounded-full flex items-center justify-center mb-6">
                  <ClipboardList className="w-8 h-8 text-[#F5BC00]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Pesanan Sedang Diverifikasi</h3>
                <p className="text-gray-500 max-w-md mx-auto mb-8 leading-relaxed">
                  Tim admin kami sedang meninjau detail pesanan dan manifest pengiriman Anda. Instruksi pembayaran akan muncul secara otomatis di halaman ini setelah proses verifikasi selesai.
                </p>
                <p className="text-sm font-bold text-[#F5BC00] flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Estimasi 15-30 Menit
                </p>
              </div>

              <div className="bg-[#DCEFFE] p-4 rounded-xl flex flex-col w-fit h-fit">
                <h3 className="font-bold text-gray-900 text-base mb-1">Butuh Bantuan?</h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed max-w-[280px]">
                  Hubungi tim operasional kami jika Anda memiliki pertanyaan mengenai pesanan ini.
                </p>
                <button className="text-sm font-bold text-gray-900 flex items-center gap-2 w-max hover:text-blue-700 transition-colors">
                  Buka Pusat Bantuan <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Pengantaran */}
        {statusStep === 2 && (
          <>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#F5BC00]/30">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Detail Pengiriman</h3>
                <Truck className="w-6 h-6 text-[#F5BC00]" />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">MANIFEST ID</p>
                  <p className="font-bold text-gray-900">#{currentOrder.id}</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">TITIK AWAL</p>
                  <p className="font-bold text-gray-900">{currentOrder.alamatAsal || '-'}</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">TUJUAN</p>
                  <p className="font-bold text-gray-900">{currentOrder.alamatTujuan || '-'}</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">MUATAN</p>
                  <p className="font-bold text-gray-900">{currentOrder.jenisPaket} ({currentOrder.totalBerat} Kg)</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#F5BC00]">
                <p className="text-[11px] font-bold tracking-wider text-gray-600 mb-5 uppercase">
                  Informasi Pengantar
                </p>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-[72px] h-[72px] bg-[#EFEFEF] rounded-2xl flex items-center justify-center shrink-0">
                    <UserIcon className="w-8 h-8 text-gray-700" />
                  </div>
                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex gap-10">
                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-gray-500 mb-1 uppercase">Nama Driver</p>
                        <p className="text-xl font-bold text-gray-900">{currentOrder.picPengirim || 'Driver MPL'}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-gray-500 mb-1 uppercase">Jenis Kendaraan</p>
                        <p className="text-xl font-bold text-gray-900">{currentOrder.jenisKendaraan || '-'}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <a href={`tel:${currentOrder.nomorTeleponPengirim}`} className="bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-colors">
                        <Phone className="w-4 h-4" /> Hubungi Lapangan
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#DCEFFE] p-7 lg:p-8 rounded-2xl flex flex-col h-fit">
                <h3 className="font-bold text-gray-900 text-lg mb-3">Butuh Bantuan?</h3>
                <p className="text-[15px] text-slate-700 mb-8 leading-relaxed">
                  Ada kendala dalam penerimaan barang? Tim operasional kami siap membantu.
                </p>
                <button className="text-[15px] font-bold text-gray-900 flex items-center gap-2 w-max hover:text-blue-700 transition-colors">
                  Buka Pusat Bantuan <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 3: Selesai */}
        {statusStep === 3 && (
          <>
            <div className="bg-green-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-900 mb-1">Terima kasih telah menggunakan layanan kami</h3>
                <p className="text-sm text-green-800">
                  Logistik Anda telah terkirim dengan selamat ke destinasi <span className="font-bold">{currentOrder.namaPenerima}</span>.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#F5BC00]/30">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">MANIFEST ID</p>
                  <h2 className="text-2xl font-bold text-gray-900">#{currentOrder.id}</h2>
                </div>
                <div className="bg-green-50 text-green-600 px-4 py-2 rounded-full text-sm font-bold">
                  Selesai & Terkirim
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">DETAIL BARANG</p>
                  <p className="font-bold text-gray-900">{currentOrder.jenisPaket}</p>
                  <p className="text-sm text-gray-500 mt-1">Total Berat: {currentOrder.totalBerat} Kg</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-gray-400 mb-1">TUJUAN PENGIRIMAN</p>
                  <p className="font-bold text-gray-900">{currentOrder.alamatTujuan}</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-8 rounded-2xl">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                <h3 className="font-bold text-gray-900 text-lg">Beri Ulasan Layanan</h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-center font-bold text-gray-900 mb-4">Bagaimana pengalaman pengiriman Anda?</p>
                <div className="flex justify-center gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-8 h-8 text-[#F5BC00] cursor-pointer hover:scale-110 transition-transform" />
                  ))}
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tuliskan feedback Anda..."
                  className="w-full h-24 bg-gray-50 border border-gray-200 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#F5BC00] mb-4"
                ></textarea>
                <button
                  onClick={() => setShowReviewSuccess(true)}
                  className="w-full bg-[#F5BC00] hover:bg-[#F5BC00]/90 text-white font-bold py-3 px-4 rounded-xl transition-colors"
                >
                  Kirim Ulasan
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// KOMPONEN: HISTORY PESANAN (VIEW ALL ALL COMPLETED ORDERS)
// ============================================================================
const HistoryPesanan = () => {
  const [historyOrders, setHistoryOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // Mengasumsikan ada endpoint untuk mengambil status SELESAI
        const response = await api.get('/order/view/SELESAI');
        const resultData = response.data.data || response.data;
        setHistoryOrders(Array.isArray(resultData) ? resultData : (resultData ? [resultData] : []));
      } catch (error) {
        console.error("Gagal memuat riwayat pesanan:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#F5BC00]"></div>
      </div>
    );
  }

  if (historyOrders.length === 0 && !selectedOrder) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-center animate-in fade-in">
        <Package className="w-32 h-32 text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Riwayat Pesanan Kosong</h2>
        <p className="text-gray-500">Anda belum memiliki riwayat pengiriman logistik yang selesai.</p>
      </div>
    );
  }

  // Jika tombol detail diklik, render lembar Manifest Detail
  if (selectedOrder) {
    return (
      <div className="max-w-4xl animate-in fade-in slide-in-from-right-8 duration-300">
        <button onClick={() => setSelectedOrder(null)} className="text-sm font-bold text-gray-500 mb-6 flex items-center gap-2 hover:text-gray-900">
          &larr; KEMBALI KE HISTORY
        </button>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Detail Pesanan Saya</h1>
          <p className="text-gray-500">Kelola dan pantau seluruh pengiriman logistik Anda dengan mudah.</p>
          <p className="text-xs font-bold text-gray-400 tracking-wider mt-2">HISTORY PESANAN &gt; Order #{selectedOrder.id}</p>
        </div>

        <ProgressBar currentStep={3} />

        <div className="bg-white rounded-3xl p-8 shadow-sm border-l-4 border-[#F5BC00] mb-6 relative">
          <div className="absolute top-8 right-8 bg-[#F5BC00] text-white text-[10px] font-bold px-3 py-1 rounded uppercase">
            STATUS: {selectedOrder.status}
          </div>

          <h3 className="text-xs font-bold text-gray-400 tracking-widest mb-6">INFORMASI PELANGGAN</h3>
          <div className="grid grid-cols-2 gap-8 mb-10 border-b border-gray-100 pb-10">
            <div>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">Nama Pengirim / Gudang</p>
              <p className="text-lg font-bold text-gray-900 mb-4">{selectedOrder.namaPengirim}</p>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">PIC Pengirim</p>
              <p className="font-bold text-gray-900 mb-4">{selectedOrder.picPengirim || '-'}</p>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">Telepon Pengirim</p>
              <p className="font-bold text-gray-900">{selectedOrder.nomorTeleponPengirim || '-'}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">Nama Penerima / Gudang</p>
              <p className="text-lg font-bold text-gray-900 mb-4">{selectedOrder.namaPenerima}</p>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">PIC Penerima</p>
              <p className="font-bold text-gray-900 mb-4">{selectedOrder.picPenerima || '-'}</p>
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider uppercase">Telepon Penerima</p>
              <p className="font-bold text-gray-900">{selectedOrder.nomorTeleponPenerima || '-'}</p>
            </div>
          </div>

          <h3 className="text-xs font-bold text-gray-400 tracking-widest mb-4">INFORMASI MUATAN</h3>
          <h2 className="text-xl font-bold text-gray-900 mb-6">{selectedOrder.jenisPaket}</h2>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-[#F8F9FA] p-5 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider">TOTAL BERAT</p>
              <p className="text-xl font-bold text-gray-900">{selectedOrder.totalBerat} <span className="text-sm font-normal">KG</span></p>
            </div>
            <div className="bg-[#F8F9FA] p-5 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider">JENIS PAKET</p>
              <p className="text-xl font-bold text-gray-900">{selectedOrder.jenisPaket}</p>
            </div>
            <div className="bg-[#F8F9FA] p-5 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider">TOTAL PAKET</p>
              <p className="text-xl font-bold text-gray-900">{selectedOrder.totalPaket} <span className="text-sm font-normal">PAKET</span></p>
            </div>
          </div>

          <div className="bg-[#F8F9FA] rounded-2xl p-6">
            <h3 className="text-[13px] font-bold text-gray-600 tracking-widest mb-6 uppercase">RUTE PENGIRIMAN</h3>
            <div className="relative pl-8">
              <div className="absolute left-[9px] top-4 bottom-6 w-[2px] border-l-[2px] border-dashed border-gray-300"></div>
              <div className="mb-8 relative">
                <div className="absolute -left-[32px] top-1 w-5 h-5 bg-white border-[3px] border-[#F5BC00] rounded-full flex items-center justify-center z-10">
                  <div className="w-1.5 h-1.5 bg-[#F5BC00] rounded-full"></div>
                </div>
                <p className="text-[10px] font-bold text-[#F5BC00] mb-1 tracking-wider uppercase">TITIK MUAT</p>
                <h4 className="text-sm font-bold text-gray-900 mb-0.5">{selectedOrder.alamatAsal}</h4>
              </div>
              <div className="relative">
                <div className="absolute -left-[34px] top-1 w-6 h-6 bg-[#F5BC00] text-white flex items-center justify-center rounded-full z-10">
                  <MapPin className="w-3.5 h-3.5 text-white" fill="white" />
                </div>
                <p className="text-[10px] font-bold text-[#F5BC00] mb-1 tracking-wider uppercase">TITIK BONGKAR</p>
                <h4 className="text-sm font-bold text-gray-900 mb-0.5">{selectedOrder.alamatTujuan}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Riwayat Pesanan Saya</h1>
        <p className="text-gray-500">Kelola dan pantau seluruh pengiriman logistik Anda dengan mudah.</p>
      </div>

      <div className="space-y-6">
        {historyOrders.map((order) => (
          <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="w-full">
              <div className="flex gap-4 items-center mb-6">
                <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded text-sm">#{order.id}</span>
                <span className="bg-green-50 text-green-600 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Check className="w-3 h-3" /> {order.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1">MUATAN BARANG</p>
                  <p className="font-bold text-gray-900">{order.jenisPaket}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1">JENIS ARMADA</p>
                  <p className="font-bold text-gray-900">{order.jenisKendaraan || 'Mobil Box'}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-gray-400 mb-1">RUTE PERJALANAN</p>
                <div className="flex items-center gap-2 font-bold text-gray-900 text-base max-w-md truncate">
                  {order.alamatAsal} <ArrowRight className="w-4 h-4 text-[#F5BC00]" /> {order.alamatTujuan}
                </div>
              </div>
            </div>
            <button onClick={() => setSelectedOrder(order)} className="w-full md:w-auto shrink-0 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-xl transition-colors whitespace-nowrap">
              Lihat Detail &rarr;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pesanan;