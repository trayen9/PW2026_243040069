function ItemTransaksi({ transaksi, onHapus }) {
  // Menentukan jenis transaksi
  const pemasukan = transaksi.jenis === "Pemasukan";

  // Format nominal menjadi Rupiah
  const nominalRupiah = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(transaksi.nominal);

  return (
    <li className="transaksi-item">
      <div className="detail-transaksi">
        <strong>{transaksi.keterangan}</strong>

        <span className="jenis-transaksi">{transaksi.jenis}</span>
      </div>

      {/* Warna nominal berdasarkan jenis transaksi */}
      <span className={`nominal ${pemasukan ? "warna-hijau" : "warna-merah"}`}>
        {pemasukan ? "+" : "-"} {nominalRupiah}
      </span>

      {/* Tombol untuk menghapus transaksi */}
      <button
        type="button"
        className="btn-hapus"
        onClick={() => onHapus(transaksi.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTransaksi;
