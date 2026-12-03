document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    // FILTER PRODUK
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const kategori = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(function (card) {
                if (
                    kategori === "semua" ||
                    card.dataset.kategori === kategori
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // DETAIL PRODUK
    const modal = document.getElementById("modal");
    const namaProduk = document.getElementById("namaProduk");
    const deskripsiProduk = document.getElementById("deskripsiProduk");

    document.querySelectorAll(".detail-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".product-card");

            namaProduk.textContent = card.querySelector("h3").textContent;
            deskripsiProduk.textContent = card.dataset.deskripsi;

            modal.style.display = "flex";
        });
    });

    // TUTUP DETAIL
    function tutupModal() {
        modal.style.display = "none";
    }

    document.getElementById("closeModal").addEventListener("click", tutupModal);
    document.getElementById("tutupDetail").addEventListener("click", tutupModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            tutupModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            tutupModal();
        }
    });

    // PESAN PRODUK MELALUI WHATSAPP
    const nomorWhatsApp = "6289541708094";

    document.querySelectorAll(".order-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".product-card");

            const nama = card.querySelector("h3").textContent;
            const harga = card.querySelector(".price").textContent;

            const pesan =
                "Halo Pesona Lokal, saya ingin memesan produk berikut:\n\n" +
                "Nama produk: " + nama + "\n" +
                "Harga: " + harga + "\n\n" +
                "Apakah produk ini tersedia?";

            const linkWhatsApp =
                "https://wa.me/" + nomorWhatsApp +
                "?text=" + encodeURIComponent(pesan);

            window.open(linkWhatsApp, "_blank");
        });
    });

});