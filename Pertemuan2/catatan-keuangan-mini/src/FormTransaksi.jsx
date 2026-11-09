import { useState } from "react";

function FormTransaksi({ onTambah }) {
  // State untuk input formulir
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState("");
  const [jenis, setJenis] = useState("Pemasukan");

  // Validasi formulir
  const angkaNominal = Number(nominal);

  const tidakValid =
    keterangan.trim() === "" ||
    nominal.trim() === "" ||
    !Number.isFinite(angkaNominal) ||
    angkaNominal <= 0;

  // Menangani pengiriman formulir
  const tanganiKirim = (event) => {
    event.preventDefault();

    if (tidakValid) return;

    // Mengirim data ke App.jsx
    onTambah({
      keterangan: keterangan.trim(),
      nominal: Number(nominal),
      jenis: jenis,
    });

    // Mengosongkan formulir setelah disimpan
    setKeterangan("");
    setNominal("");
    setJenis("Pemasukan");
  };

  return (
    <form onSubmit={tanganiKirim}>
      <div className="form-group">
        <label htmlFor="keterangan">Keterangan Transaksi</label>
        <input
          id="keterangan"
          type="text"
          placeholder="Contoh: Uang saku"
          value={keterangan}
          onChange={(event) => setKeterangan(event.target.value)}
          maxLength={50}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="nominal">Nominal (Rp)</label>
        <input
          id="nominal"
          type="number"
          placeholder="Contoh: 50000"
          min="1"
          step="1"
          value={nominal}
          onChange={(event) => setNominal(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="jenis">Jenis Transaksi</label>
        <select
          id="jenis"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
        >
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
      </div>

      {nominal !== "" && angkaNominal <= 0 && (
        <p className="pesan-error">Nominal harus lebih dari 0.</p>
      )}

      <button className="btn-simpan" type="submit" disabled={tidakValid}>
        Simpan Transaksi
      </button>
    </form>
  );
}

export default FormTransaksi;
