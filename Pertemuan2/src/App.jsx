import { useState, useEffect } from "react";
import "./App.css";
import Kartu from "./Kartu";
import Penghitung from "./Penghitung";
import FormTugas from "./FormTugas";
import ItemTugas from "./ItemTugas";

const tugasAwal = [
  { id: 1, judul: "Install Node.js dan Vite", selesai: true },
  { id: 2, judul: "Pelajari useState", selesai: false },
];

function App() {
  // State utama: menyimpan daftar tugas
  const [daftarTugas, setDaftarTugas] = useState(() => {
    try {
      const data = localStorage.getItem("daftar-tugas");

      if (data) {
        const hasil = JSON.parse(data);
        if (Array.isArray(hasil)) return hasil;
      }
    } catch (error) {
      console.error("Gagal membaca data tersimpan:", error);
    }

    return tugasAwal;
  });

  // TUGAS 1: state untuk pilihan filter
  const [filter, setFilter] = useState("semua");

  // Efek A: dijalankan saat komponen pertama kali tampil
  useEffect(() => {
    console.log("Aplikasi Daftar Tugas siap digunakan!");
  }, []);

  // Efek B: memperbarui judul tab browser
  useEffect(() => {
    const sisa = daftarTugas.filter((tugas) => !tugas.selesai).length;

    document.title = `Tugas (${sisa} belum selesai)`;
  }, [daftarTugas]);

  // Efek C: menyimpan daftar tugas ke localStorage
  useEffect(() => {
    localStorage.setItem("daftar-tugas", JSON.stringify(daftarTugas));
  }, [daftarTugas]);

  // Menambahkan tugas baru
  const tambahTugas = (judul) => {
    const tugasBaru = {
      id: Date.now() + Math.random(),
      judul: judul,
      selesai: false,
    };

    setDaftarTugas((sebelumnya) => [...sebelumnya, tugasBaru]);
  };

  // Mengubah status selesai atau belum selesai
  const ubahStatus = (id) => {
    setDaftarTugas((sebelumnya) =>
      sebelumnya.map((tugas) =>
        tugas.id === id ? { ...tugas, selesai: !tugas.selesai } : tugas,
      ),
    );
  };

  // Menghapus satu tugas
  const hapusTugas = (id) => {
    setDaftarTugas((sebelumnya) =>
      sebelumnya.filter((tugas) => tugas.id !== id),
    );
  };

  // TUGAS 2: menghapus seluruh tugas yang selesai
  const hapusSemuaSelesai = () => {
    setDaftarTugas((sebelumnya) =>
      sebelumnya.filter((tugas) => !tugas.selesai),
    );
  };

  // Menghitung jumlah tugas yang sudah selesai
  const jumlahSelesai = daftarTugas.filter((tugas) => tugas.selesai).length;

  // TUGAS 1: menyaring tugas sesuai pilihan filter
  const daftarDitampilkan = daftarTugas.filter((tugas) => {
    if (filter === "selesai") {
      return tugas.selesai;
    }

    if (filter === "belum") {
      return !tugas.selesai;
    }

    return true;
  });

  return (
    <div className="wadah">
      <h1 className="judul">Daftar Tugas Praktikum</h1>

      <p className="subjudul">
        Laboratorium Informatika - Modul 2: React Lanjutan
      </p>

      {/* Komponen penghitung dari langkah praktikum */}
      <Penghitung />

      {/* Formulir penambahan tugas */}
      <Kartu judul="Tambah Tugas Baru">
        <FormTugas onTambah={tambahTugas} />
      </Kartu>

      {/* Menampilkan daftar tugas */}
      <Kartu judul="Daftar Tugas">
        <p className="ringkasan">
          {jumlahSelesai} dari {daftarTugas.length} tugas selesai
        </p>

        {/* TUGAS 1: tombol filter */}
        <div className="filter-grup">
          <button
            type="button"
            className={`tombol tombol-filter ${
              filter === "semua" ? "aktif" : ""
            }`}
            onClick={() => setFilter("semua")}
          >
            Semua
          </button>

          <button
            type="button"
            className={`tombol tombol-filter ${
              filter === "belum" ? "aktif" : ""
            }`}
            onClick={() => setFilter("belum")}
          >
            Belum Selesai
          </button>

          <button
            type="button"
            className={`tombol tombol-filter ${
              filter === "selesai" ? "aktif" : ""
            }`}
            onClick={() => setFilter("selesai")}
          >
            Selesai
          </button>
        </div>

        {/* TUGAS 2: conditional rendering menggunakan && */}
        {jumlahSelesai > 0 && (
          <button
            type="button"
            className="tombol tombol-merah tombol-hapus-semua"
            onClick={hapusSemuaSelesai}
          >
            Hapus Semua yang Selesai
          </button>
        )}

        {/* Menampilkan daftar berdasarkan filter */}
        {daftarDitampilkan.length === 0 ? (
          <p className="kosong">
            {daftarTugas.length === 0
              ? "Belum ada tugas. Yuk tambahkan tugas pertamamu!"
              : "Tidak ada tugas pada filter ini."}
          </p>
        ) : (
          <ul className="daftar">
            {daftarDitampilkan.map((tugas) => (
              <ItemTugas
                key={tugas.id}
                tugas={tugas}
                onUbahStatus={ubahStatus}
                onHapus={hapusTugas}
              />
            ))}
          </ul>
        )}
      </Kartu>
    </div>
  );
}

export default App;
