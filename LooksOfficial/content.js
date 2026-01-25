(() => {
  const BADGE_CLASS = "looks-official-badge";

  const SVG_BADGE = `
    <span class="${BADGE_CLASS}" style="margin-left:4px; display:inline-flex; align-items:center; vertical-align:middle;">
      <svg aria-label="Verified" fill="rgb(0, 149, 246)" height="18" width="18" viewBox="0 0 40 40">
        <path fill-rule="evenodd" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/>
      </svg>
    </span>
  `;

  function injectBadges() {
    // 1. Target Profil (h2) & Target Feed (Nama di atas postingan)
    // Selector ini mencari nama user di profil dan di feed
    const nameElements = document.querySelectorAll('h2, canvas + div span a, span > a[role="link"] > span');

    nameElements.forEach((el) => {
      // Pastikan kita hanya menargetkan teks username (biasanya tebal/bold)
      if (el.innerText.trim() === "" || el.children.length > 1) return;

      // Cari container terdekat untuk cek verifikasi
      const container = el.closest('div');
      if (!container) return;

      // CEK: Apakah sudah ada centang asli? (Mencari SVG Verified milik IG)
      const hasOriginal = container.querySelector('svg[aria-label="Verified"], svg[title="Verified"]');
      
      // CEK: Apakah kita sudah kasih centang palsu sebelumnya?
      const hasFake = container.querySelector(`.${BADGE_CLASS}`);

      if (!hasOriginal && !hasFake) {
        // Tambahkan di samping elemen nama
        el.insertAdjacentHTML("afterend", SVG_BADGE);
      }
    });
  }

  // Gunakan Observer yang lebih efisien
  const observer = new MutationObserver(() => {
    injectBadges();
  });

  observer.observe(document.body, { childList: true, subtree: true });
  
  // Jalankan langsung saat load
  injectBadges();
})();