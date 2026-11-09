function BadgeSkill({ namaSkill, level }) {
  const pilihanWarna = {
    Pemula: {
      latar: "#FFF3CD",
      teks: "#856404",
    },
    Menengah: {
      latar: "#D1ECF1",
      teks: "#0C5460",
    },
    Mahir: {
      latar: "#D4EDDA",
      teks: "#155724",
    },
  };

  const warna = pilihanWarna[level] || {
    latar: "#E2E3E5",
    teks: "#383D41",
  };

  return (
    <span
      className="badge-skill"
      style={{
        backgroundColor: warna.latar,
        color: warna.teks,
      }}
    >
      {namaSkill} - {level}
    </span>
  );
}

export default BadgeSkill;
