function KartuProfil({ nama, npm, kelas, status, fotoUrl }) {
  return (
    <article className="kartu-profil">
      <div className="baris-profil">
        <div className="avatar">
          {fotoUrl ? (
            <img src={fotoUrl} alt={`Foto ${nama}`} />
          ) : (
            <span aria-label={`Inisial ${nama}`}>{nama.charAt(0)}</span>
          )}
        </div>

        <div>
          <h3>{nama}</h3>
          <p>
            NPM: <strong>{npm}</strong>
          </p>
          <p>Kelas: {kelas}</p>
        </div>
      </div>

      <div className="bagian-status">
        <span className={`status ${status === "Aktif" ? "aktif" : "lainnya"}`}>
          Status Akademik: {status}
        </span>
      </div>
    </article>
  );
}

export default KartuProfil;
