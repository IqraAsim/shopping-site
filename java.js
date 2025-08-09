// Add item to cart (stored in localStorage)
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

// Display cart items
if (document.getElementById('cart-items')) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartContainer = document.getElementById('cart-items');
    let totalPrice = 0;

    cart.forEach(item => {
        let div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `<strong>${item.name}</strong> - $${item.price}`;
        cartContainer.appendChild(div);
        totalPrice += item.price;
    });

    document.getElementById('total-price').textContent = totalPrice;
}

// Clear cart
function clearCart() {
    localStorage.removeItem('cart');
    location.reload();
}

const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let scrollAmount = 0;
const cardWidth = 320; // card width + margin

nextBtn.addEventListener('click', () => {
    scrollAmount += cardWidth;
    slider.style.transform = `translateX(-${scrollAmount}px)`;

    if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
        scrollAmount = 0;
    }
});

prevBtn.addEventListener('click', () => {
    scrollAmount -= cardWidth;
    if (scrollAmount < 0) {
        scrollAmount = slider.scrollWidth - slider.clientWidth;
    }
    slider.style.transform = `translateX(-${scrollAmount}px)`;
});
