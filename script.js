// Fitur filter kategori produk
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const productCount = document.getElementById("productCount");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // Mengatur tombol aktif
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const kategori = button.dataset.category;
        let jumlah = 0;

        // Menampilkan produk sesuai kategori
        productCards.forEach(function(card) {
            const kategoriProduk = card.dataset.category;

            if (kategori === "semua" || kategori === kategoriProduk) {
                card.style.display = "block";
                jumlah++;
            } else {
                card.style.display = "none";
            }
        });

        productCount.textContent = "Menampilkan " + jumlah + " produk";
    });
});


// Fitur detail produk
const detailButtons = document.querySelectorAll(".detail-btn");
const productModal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");

detailButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        modalTitle.textContent = button.dataset.name;
        modalDescription.textContent = button.dataset.description;

        productModal.classList.add("show");
        productModal.setAttribute("aria-hidden", "false");
    });
});

// Menutup detail produk
closeModal.addEventListener("click", function() {
    productModal.classList.remove("show");
    productModal.setAttribute("aria-hidden", "true");
});

// Menutup modal ketika bagian luar diklik
productModal.addEventListener("click", function(event) {
    if (event.target === productModal) {
        productModal.classList.remove("show");
        productModal.setAttribute("aria-hidden", "true");
    }
});

// Menutup modal dengan tombol Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        productModal.classList.remove("show");
        productModal.setAttribute("aria-hidden", "true");
    }
});