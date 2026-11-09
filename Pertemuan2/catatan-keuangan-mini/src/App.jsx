import { useState, useEffect } from "react";
import FormTransaksi from "./FormTransaksi";
import ItemTransaksi from "./ItemTransaksi";
import "./App.css";

// Mengubah angka menjadi format Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
};

function App() {
  // State utama: mengambil transaksi dari localStorage
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    try {
      const data = localStorage.getItem("catatan-keuangan-mini");

      if (data) {
        const hasil = JSON.parse(data);

        if (Array.isArray(hasil)) {
          return hasil;
        }
      }
    } catch (error) {
      console.error("Gagal membaca transaksi:", error);
    }

    return [];
  });

  // Menyimpan transaksi setiap kali state berubah
  useEffect(() => {
    localStorage.setItem(
      "catatan-keuangan-mini",
      JSON.stringify(daftarTransaksi),
    );
  }, [daftarTransaksi]);

  // Mengubah judul tab browser
  useEffect(() => {
    document.title = "Catatan Keuangan Mini";
  }, []);

  // Menambahkan transaksi baru
  const tambahTransaksi = ({ keterangan, nominal, jenis }) => {
    const angka = Number(nominal);

    // Validasi data transaksi
    if (
      keterangan.trim() === "" ||
      !Number.isFinite(angka) ||
      angka <= 0 ||
      !["Pemasukan", "Pengeluaran"].includes(jenis)
    ) {
      return;
    }

    const transaksiBaru = {
      id: Date.now() + Math.random(),
      keterangan: keterangan.trim(),
      nominal: angka,
      jenis: jenis,
    };

    setDaftarTransaksi((sebelumnya) => [transaksiBaru, ...sebelumnya]);
  };

  // Menghapus transaksi berdasarkan ID
  const hapusTransaksi = (id) => {
    setDaftarTransaksi((sebelumnya) =>
      sebelumnya.filter((transaksi) => transaksi.id !== id),
    );
  };

  // Menghitung total pemasukan
  const totalPemasukan = daftarTransaksi
    .filter((transaksi) => transaksi.jenis === "Pemasukan")
    .reduce((total, transaksi) => total + transaksi.nominal, 0);

  // Menghitung total pengeluaran
  const totalPengeluaran = daftarTransaksi
    .filter((transaksi) => transaksi.jenis === "Pengeluaran")
    .reduce((total, transaksi) => total + transaksi.nominal, 0);

  // Menghitung saldo akhir secara otomatis
  const totalSaldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="container">
      <header className="header">
        <h1>Catatan Keuangan Mini</h1>
        <p>Aplikasi Pencatatan Pemasukan dan Pengeluaran</p>
        <span>Praktikum Web - Modul 2 React Lanjutan</span>
      </header>

      {/* Bagian ringkasan keuangan */}
      <section className="ringkasan-keuangan">
        <div className="saldo-card">
          <p>Total Saldo</p>
          <h2>{formatRupiah(totalSaldo)}</h2>
        </div>

        <div className="ringkasan-detail">
          <div className="info-card">
            <p>Total Pemasukan</p>
            <h3 className="warna-hijau">{formatRupiah(totalPemasukan)}</h3>
          </div>

          <div className="info-card">
            <p>Total Pengeluaran</p>
            <h3 className="warna-merah">{formatRupiah(totalPengeluaran)}</h3>
          </div>
        </div>
      </section>

      {/* Komponen formulir */}
      <section className="kartu">
        <h2>Tambah Transaksi Baru</h2>
        <FormTransaksi onTambah={tambahTransaksi} />
      </section>

      {/* Komponen daftar transaksi */}
      <section className="kartu">
        <h2>Riwayat Transaksi</h2>

        <p className="jumlah-transaksi">
          Total transaksi: {daftarTransaksi.length}
        </p>

        {/* Conditional Rendering */}
        {daftarTransaksi.length === 0 ? (
          <p className="pesan-kosong">
            Belum ada transaksi. Silakan tambahkan transaksi pertamamu!
          </p>
        ) : (
          <ul className="daftar-transaksi">
            {daftarTransaksi.map((transaksi) => (
              <ItemTransaksi
                key={transaksi.id}
                transaksi={transaksi}
                onHapus={hapusTransaksi}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
