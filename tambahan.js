// Learnify: fitur tambahan (app.js tidak diubah)
window.MODUL_PDF = {
  "7": {
    "matematika": "Matematika",
    "bahasa indonesia": "Bahasa Indonesia",
    "bahasa inggris": "Bahasa Inggris",
    "ipa": "IPA",
    "ips": "IPS",
    "informatika": "INFORMATIKA",
    "pendidikan pancasila": "PPKN",
    "pendidikan agama dan budi pekerti": "pendididkan agama",
    "pjok": "PJOK",
    "seni budaya": "Seni buddaya",
    "prakarya": "Prakarya",
  },
  "8": {
    "matematika": "Matematika",
    "bahasa indonesia": "Indonesia",
    "bahasa inggris": "Bahasa Inggris",
    "ipa": "IPA",
    "ips": "IPS",
    "informatika": "Informatika",
    "pendidikan pancasila": "Pendidikan Pancasila",
    "pendidikan agama dan budi pekerti": "pendidikan agama",
    "pjok": "PJOK",
    "seni budaya": "Seni Budaya",
    "prakarya": "Prakarya",
  },
  "9": {
    "matematika": "Matematika",
    "bahasa indonesia": "Indonesia",
    "bahasa inggris": "Inggris",
    "ipa": "IPA",
    "ips": "IPS",
    "informatika": "Informatika",
    "pendidikan pancasila": "Pendidikan pancasila",
    "pendidikan agama dan budi pekerti": "pendidikan agama",
    "pjok": "PJOK",
    "seni budaya": "Seni Budaya",
    "prakarya": "Prakarya",
  },
};

(function () {
  const isi = document.getElementById("contentModalBody");
  if (!isi) return;
  new MutationObserver(function () {
    const label = isi.querySelector(".eyebrow");
    if (!label || isi.querySelector(".tombol-modul")) return;
    const cocok = label.textContent.match(/^(.*?)\s*·\s*KELAS\s*([789])/i);
    if (!cocok) return;
    const nama = (window.MODUL_PDF[cocok[2]] || {})[cocok[1].trim().toLowerCase()];
    if (!nama) return;
    const tombol = document.createElement("a");
    tombol.className = "btn btn-primary tombol-modul";
    tombol.target = "_blank";
    tombol.href = encodeURI("modul/modul kelas " + cocok[2] + "/" + nama + ".pdf");
    tombol.textContent = "📘 Buka Modul Kelas " + cocok[2];
    tombol.style.cssText = "display:block;width:fit-content;margin-bottom:16px";
    isi.prepend(tombol);
  }).observe(isi, { childList: true });
})();