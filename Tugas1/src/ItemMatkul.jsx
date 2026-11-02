function ItemMatkul({ kode, nama, sks, hari }) {
  return (
    <li className="item-matkul">
      <div>
        <p className="nama-matkul">
          <strong>{kode}</strong> - {nama}
        </p>

        <p className="jadwal-matkul">Jadwal Sesi: {hari}</p>
      </div>

      <span className="badge-sks">{sks} SKS</span>
    </li>
  );
}

export default ItemMatkul;
