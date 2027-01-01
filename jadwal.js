// Learnify: jadwal belajar rutin (disimpan di browser)
(function () {
  const form = document.getElementById("jadwalForm");
  const daftar = document.getElementById("jadwalList");
  if (!form || !daftar) return;
  const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  let jadwal = [];
  try {
    jadwal = JSON.parse(localStorage.getItem("jadwalBelajar")) || [];
  } catch (e) {
    console.warn(e);
  }

  SUBJECTS.forEach(function (s) {
    document.getElementById("jadwalMapel").add(new Option(s[0], s[0]));
  });

  function simpan() {
    try {
      localStorage.setItem("jadwalBelajar", JSON.stringify(jadwal));
    } catch (e) {
      toast("Jadwal tidak bisa disimpan di browser ini.");
    }
  }

  function tampilkan() {
    if (!jadwal.length) {
      daftar.innerHTML = '<div class="empty-state">Belum ada jadwal. Yuk buat yang pertama!</div>';
      return;
    }
    jadwal.sort(function (a, b) {
      return HARI.indexOf(a.hari) - HARI.indexOf(b.hari) || a.jam.localeCompare(b.jam);
    });
    daftar.innerHTML = jadwal.map(function (j, i) {
      return '<div class="jadwal-item"><div><b>' + escapeHtml(j.hari) + " · " + escapeHtml(j.jam) +
        "</b><span>" + escapeHtml(j.mapel) + (j.catatan ? " — " + escapeHtml(j.catatan) : "") +
        '</span></div><button class="btn btn-light" type="button" data-hapus="' + i + '">Hapus</button></div>';
    }).join("");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    jadwal.push({
      hari: document.getElementById("jadwalHari").value,
      jam: document.getElementById("jadwalJam").value,
      mapel: document.getElementById("jadwalMapel").value,
      catatan: document.getElementById("jadwalCatatan").value.trim()
    });
    simpan();
    tampilkan();
    form.reset();
    toast("Jadwal ditambahkan!");
  });

  daftar.addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-hapus]");
    if (!tombol) return;
    jadwal.splice(Number(tombol.dataset.hapus), 1);
    simpan();
    tampilkan();
  });

  // Kartu "Jadwal belajar rutin" di beranda jadi bisa diklik
  document.querySelectorAll(".step-card").forEach(function (kartu) {
    if (!/jadwal/i.test(kartu.querySelector("h3").textContent)) return;
    kartu.classList.add("kartu-jadwal");
    kartu.tabIndex = 0;
    kartu.setAttribute("role", "button");
    kartu.addEventListener("click", function () { showPage("jadwal"); });
    kartu.addEventListener("keydown", function (e) {
      if (e.key === "Enter") showPage("jadwal");
    });
  });

  tampilkan();
})();