function KartuProyek({ judul, deskripsi, teknologi, repoUrl }) {
  return (
    <article className="kartu-proyek">
      <span className="label-contoh">Contoh proyek</span>

      <h3>{judul}</h3>

      <p>{deskripsi}</p>

      <ul className="daftar-teknologi" aria-label={`Teknologi ${judul}`}>
        {teknologi.map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>

      <a
        className="tombol-repo"
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Repositori GitHub
      </a>
    </article>
  );
}

export default KartuProyek;
