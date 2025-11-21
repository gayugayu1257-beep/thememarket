const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

// HAMBURGER TOGGLE
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// MOBILE DROPDOWN CLICK
const dropdownButtons = document.querySelectorAll(".dropdown > a");

dropdownButtons.forEach(btn => {
    btn.addEventListener("click", function (e) {
        if (window.innerWidth <= 950) {
            e.preventDefault();
            const menu = this.nextElementSibling;
            menu.classList.toggle("show");
        }
    });
});

// Your cart items
let items = [
    { id: 1, name: "Wordpress Theme", price: 99, qty: 1, img: "images/hqdefault.jpg" },
    { id: 2, name: "Restaurant Template", price: 12, qty: 1, img: "images/19-best-web-design-portfolio-examples-to-inspire-yours-currentyear--3.jpeg" },
    { id: 3, name: "Avada - Website Builder", price: 12, qty: 1, img: "images/89368199915f55d5ed120e1c65a0ef9c.jpg" },
    { id: 4, name: "CreativeStudio - Agency", price: 15, qty: 1, img: "images/videograph-free-template-408x322.jpg" }
];

function loadItems() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    items.forEach(item => {
        container.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}">
            <div class="item-info">
                <div class="item-title">${item.name}</div>
                <div class="item-license">License: <u>Regular License</u></div>

                <div class="qty-box">
                    <button class="qty-btn" onclick="decrease(${item.id})">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="increase(${item.id})">+</button>

                    <span class="price">$${item.price}</span>
                </div>
            </div>
            <div class="remove" onclick="removeItem(${item.id})">×</div>
        </div>`;
    });

    updateTotal();
}

function increase(id) {
    items = items.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i);
    loadItems();
}

function decrease(id) {
    items = items.map(i =>
        i.id === id && i.qty > 1
            ? { ...i, qty: i.qty - 1 }
            : i
    );
    loadItems();
}

function removeItem(id) {
    items = items.filter(i => i.id !== id);
    loadItems();
}

function updateTotal() {
    let total = 0;
    items.forEach(i => total += i.price * i.qty);
    document.getElementById("totalAmount").innerText = total;
}

function goCheckout() {
    window.location.href = "securecheckout.html"; // navigate to next page
}

loadItems();





