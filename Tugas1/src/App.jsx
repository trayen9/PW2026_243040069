import KartuProfil from "./KartuProfil.jsx";
import BadgeSkill from "./BadgeSkill.jsx";
import ItemMatkul from "./ItemMatkul.jsx";
import KartuProyek from "./KartuProyek.jsx";

function App() {
  const repoPraktikum = "https://github.com/trayen9/PW2026_243040069";

  const daftarSkill = [
    {
      id: 1,
      namaSkill: "HTML",
      level: "Mahir",
    },
    {
      id: 2,
      namaSkill: "CSS",
      level: "Menengah",
    },
    {
      id: 3,
      namaSkill: "React",
      level: "Pemula",
    },
  ];

  const daftarPraktikum = [
    {
      id: 101,
      kode: "IF211",
      nama: "Pemrograman Web (React & Laravel)",
      sks: 3,
      hari: "Senin",
    },
    {
      id: 102,
      kode: "IF212",
      nama: "Sistem Basis Data (PostgreSQL)",
      sks: 3,
      hari: "Rabu",
    },
    {
      id: 103,
      kode: "IF213",
      nama: "Rekayasa Perangkat Lunak Terapan",
      sks: 3,
      hari: "Kamis",
    },
    {
      id: 104,
      kode: "IF214",
      nama: "Arsitektur Sistem Terdistribusi",
      sks: 2,
      hari: "Jumat",
    },
  ];

  // Sesuaikan contoh dan URL dengan proyek pribadi Anda.
  const daftarProyek = [
    {
      id: 1,
      judul: "Website Profil Mahasiswa",
      deskripsi:
        "Contoh halaman profil berisi identitas dan daftar keahlian mahasiswa.",
      teknologi: ["React", "JavaScript", "CSS"],
      repoUrl: repoPraktikum,
    },
    {
      id: 2,
      judul: "Aplikasi Daftar Tugas",
      deskripsi:
        "Ide aplikasi untuk menampilkan daftar kegiatan dan informasi tugas.",
      teknologi: ["React", "JSX", "CSS"],
      repoUrl: repoPraktikum,
    },
    {
      id: 3,
      judul: "Katalog Produk",
      deskripsi:
        "Ide halaman katalog dengan kartu produk yang dibuat dari array data.",
      teknologi: ["React", "JavaScript", "CSS"],
      repoUrl: repoPraktikum,
    },
    {
      id: 4,
      judul: "Showcase Portofolio",
      deskripsi:
        "Contoh halaman untuk menampilkan proyek, teknologi, dan tautan GitHub.",
      teknologi: ["React", "HTML", "CSS"],
      repoUrl: repoPraktikum,
    },
  ];

  const notifikasiSapaan = () => {
    alert(
      "Selamat datang di Modul 1! Anda berhasil menguasai fondasi arsitektur React JS.",
    );
  };

  return (
    <main className="container">
      <header className="judul-halaman">
        <h1>Praktikum Pemrograman Web</h1>
        <p>Tugas 1 - Komponen, Props, dan List Rendering</p>
      </header>

      <section>
        <h2>Profil Mahasiswa Praktikan</h2>

        <KartuProfil
          nama="Destrian Graha Pratama"
          npm="243040069"
          kelas="E"
          status="Aktif"
          fotoUrl=""
        />

        <h3>Keahlian</h3>
        <p className="catatan">Level berikut adalah contoh untuk latihan.</p>

        <div className="daftar-skill">
          {daftarSkill.map((skill) => (
            <BadgeSkill
              key={skill.id}
              namaSkill={skill.namaSkill}
              level={skill.level}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Daftar Rencana Praktikum Semester</h2>

        <ul className="daftar-matkul">
          {daftarPraktikum.map((matkul) => (
            <ItemMatkul key={matkul.id} {...matkul} />
          ))}
        </ul>
      </section>

      <section>
        <h2>Showcase Portofolio Mini</h2>

        <p className="catatan">
          Empat contoh proyek untuk disesuaikan dengan karya Anda. Semua tautan
          sementara menuju repositori praktikum Anda.
        </p>

        <div className="daftar-proyek">
          {daftarProyek.map((proyek) => (
            <KartuProyek key={proyek.id} {...proyek} />
          ))}
        </div>
      </section>

      <div className="area-tombol">
        <button type="button" onClick={notifikasiSapaan}>
          Uji Interaktivitas Event
        </button>
      </div>

      <footer>Destrian Graha Pratama | 243040069 | Kelas E</footer>
    </main>
  );
}

export default App;
