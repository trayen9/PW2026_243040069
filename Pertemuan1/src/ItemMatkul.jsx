function ItemMatkul({ kode, nama, sks, hari }) {
  return (
    <article className="item-matkul">
      <div>
        <h3>
          <span className="kode-matkul">{kode}</span> — {nama}
        </h3>
        <p>Jadwal Sesi: {hari}</p>
      </div>

      <span className="badge-sks">{sks} SKS</span>
    </article>
  );
}

export default ItemMatkul;
