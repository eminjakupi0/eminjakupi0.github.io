 const butonlar = document.querySelectorAll(".sekme-btn");
    const icerikler = document.querySelectorAll(".sekme-icerik");

    butonlar.forEach((btn) => {
      btn.addEventListener("click", () => {
        const hedef = btn.dataset.sekme;

        butonlar.forEach((b) => {
          const aktifMi = b === btn;
          b.classList.toggle("aktif", aktifMi);
          b.setAttribute("aria-selected", aktifMi);
        });

        icerikler.forEach((icerik) => {
          icerik.classList.toggle("aktif", icerik.id === hedef);
        });
      });
    });