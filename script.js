// Clue: JavaScript Objects (Key-Value Pairs)
const menu = [
    { name: "Classic Burger", price: 65 },
    { name: "Steamed Rice", price: 10 },
    { name: "Fried Chicken", price: 75 },
    { name: "Bottled Water", price: 25 },
    { name: "Iced Tea", price: 30 },
    { name: "Fruit Salad", price: 45 }
];

let totalAmount = 0;
const menuGrid = document.getElementById('menu-grid');
const orderList = document.getElementById('order-list');
const totalDisplay = document.getElementById('total-val');

// 1. I-display ang mga menu buttons
menu.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'menu-item';
    btn.innerHTML = `${item.name}<br>₱${item.price}`;
    
    // 2. Click event para mag-add sa order
    btn.onclick = function() {
        // Mag-create ng list item sa receipt
        const p = document.createElement('p');
        p.textContent = `${item.name} - ₱${item.price}`;
        orderList.appendChild(p);
        
        // I-update ang total
        totalAmount += item.price;
        totalDisplay.innerText = totalAmount;
    };
    
    menuGrid.appendChild(btn);
});