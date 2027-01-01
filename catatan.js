// Learnify: buku catatan dan kartu tips yang bisa diklik
(function () {
  const form = document.getElementById("catatanForm");
  const daftar = document.getElementById("catatanList");
  if (!form || !daftar) return;
  let catatan = [];
  try {
    catatan = JSON.parse(localStorage.getItem("catatanBelajar")) || [];
  } catch (e) {
    console.warn(e);
  }

  SUBJECTS.forEach(function (s) {
    document.getElementById("catatanMapel").add(new Option(s[0], s[0]));
  });

  function simpan() {
    try {
      localStorage.setItem("catatanBelajar", JSON.stringify(catatan));
      return true;
    } catch (e) {
      toast("Catatan tidak bisa disimpan di browser ini.");
      return false;
    }
  }

  function tampilkan() {
    if (!catatan.length) {
      daftar.innerHTML = '<div class="empty-state">Belum ada catatan. Yuk tulis yang pertama!</div>';
      return;
    }
    daftar.innerHTML = catatan.map(function (c, i) {
      return '<article class="catatan-item"><small>' + escapeHtml(c.mapel) + " · " + escapeHtml(c.tanggal) +
        "</small><h3>" + escapeHtml(c.judul) + "</h3><p>" + escapeHtml(c.isi) +
        '</p><button class="text-link" type="button" data-hapus="' + i + '">Hapus</button></article>';
    }).join("");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    catatan.unshift({
      judul: document.getElementById("catatanJudul").value.trim(),
      mapel: document.getElementById("catatanMapel").value,
      isi: document.getElementById("catatanIsi").value.trim(),
      tanggal: new Date().toLocaleDateString("id-ID")
    });
    if (!simpan()) return;
    tampilkan();
    form.reset();
    toast("Catatan disimpan!");
  });

  daftar.addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-hapus]");
    if (!tombol || !confirm("Hapus catatan ini?")) return;
    catatan.splice(Number(tombol.dataset.hapus), 1);
    simpan();
    tampilkan();
  });

  // Kartu di beranda jadi bisa diklik
  function bisaDiklik(kata, halaman, kelas) {
    document.querySelectorAll(".step-card").forEach(function (kartu) {
      if (!kata.test(kartu.querySelector("h3").textContent)) return;
      kartu.classList.add(kelas);
      kartu.tabIndex = 0;
      kartu.setAttribute("role", "button");
      kartu.addEventListener("click", function () { showPage(halaman); });
      kartu.addEventListener("keydown", function (e) {
        if (e.key === "Enter") showPage(halaman);
      });
    });
  }
  bisaDiklik(/catat/i, "catatan", "kartu-catatan");
  bisaDiklik(/ulangi kuis/i, "quiz", "kartu-kuis");

  tampilkan();
})();