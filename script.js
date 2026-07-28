/* =====================================
   JIALYA HIJAB
   script.js
===================================== */

// ===============================
// MOBILE MENU
// ===============================

const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });

}

// ===============================
// CART
// ===============================

let cart = localStorage.getItem("cart");

if (cart === null) {

    cart = 0;

}

cart = Number(cart);

const cartCount = document.getElementById("cart-count");

if (cartCount) {

    cartCount.innerText = cart;

}

// ===============================
// TAMBAH KE KERANJANG
// ===============================

const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        cart++;

        localStorage.setItem("cart", cart);

        if (cartCount) {

            cartCount.innerText = cart;

        }

        alert("Produk berhasil ditambahkan ke keranjang.");

    });

});

// ===============================
// SCROLL NAVBAR
// ===============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("shadow-lg");

    } else {

        header.classList.remove("shadow-lg");

    }

});

// ===============================
// BACK TO TOP
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.width = "45px";
topButton.style.height = "45px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#9B6B5C";
topButton.style.color = "white";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ===============================
// TAMPILKAN TAHUN DI FOOTER
// ===============================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

// ===============================
// ANIMASI SAAT HALAMAN DIMUAT
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

document.body.style.opacity = "0";
document.body.style.transition = "0.5s";

// ===============================
// KONFIRMASI CHECKOUT
// ===============================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Pesanan berhasil dibuat.\nTerima kasih telah berbelanja di JIALYA HIJAB.");

        localStorage.removeItem("cart");

        window.location.href = "index.html";

    });

}

// ===============================
// KONTAK
// ===============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Pesan berhasil dikirim.");

        contactForm.reset();

    });

}

console.log("JIALYA HIJAB berhasil dijalankan.");

// ===============================
// HAPUS PRODUK
// ===============================

const deleteButtons = document.querySelectorAll(".delete-item");

deleteButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (confirm("Hapus produk dari keranjang?")) {

            button.closest("tr").remove();

        }

    });

});

// ===============================
// CHECKOUT
// ===============================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Pesanan berhasil dibuat!\nTerima kasih telah berbelanja di JIALYA HIJAB.");

        localStorage.removeItem("cart");

        window.location.href = "index.html";

    });

}