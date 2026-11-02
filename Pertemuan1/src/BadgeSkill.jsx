function BadgeSkill({ namaSkill, level }) {
  let warnaBackground;
  let warnaTeks;

  if (level === "Pemula") {
    warnaBackground = "#dbeafe";
    warnaTeks = "#1e40af";
  } else if (level === "Menengah") {
    warnaBackground = "#fef3c7";
    warnaTeks = "#92400e";
  } else if (level === "Mahir") {
    warnaBackground = "#dcfce7";
    warnaTeks = "#166534";
  } else {
    warnaBackground = "#e5e7eb";
    warnaTeks = "#374151";
  }

  return (
    <span
      className="badge-skill"
      style={{
        backgroundColor: warnaBackground,
        color: warnaTeks,
      }}
    >
      {namaSkill} — {level}
    </span>
  );
}

export default BadgeSkill;
