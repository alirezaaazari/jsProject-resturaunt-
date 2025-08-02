let orderList = JSON.parse(localStorage.getItem('orders')) || [];

function renderOrders() {
    let orderItems = document.getElementById('order-items');
    orderItems.innerHTML = '';
    let itemCounts = {};
    let totalAmount = 0; 
    orderList.forEach((order, index) => {
        if (itemCounts.hasOwnProperty(order.name)) {
            itemCounts[order.name].count++;
        } else {
            itemCounts[order.name] = { count: 1, price: parseFloat(order.price) };
        }
        totalAmount += parseFloat(order.price);
    });

    for (let itemName in itemCounts) {
        let itemInfo = itemCounts[itemName];
        let listItem = document.createElement('li');
        listItem.classList.add('order-item');
        listItem.innerHTML = `
            <span>${itemName}</span>
            <span>تعداد: ${itemInfo.count}</span>
            <span>قیمت: ${itemInfo.price * itemInfo.count} تومان</span>
            <button class="remove-one-button" data-name="${itemName}">کاهش تعداد</button>
            <button class="remove-order-button" data-name="${itemName}">حذف</button>
        `;
        orderItems.appendChild(listItem);
    }

    let totalPriceElement = document.createElement('p');
    totalPriceElement.textContent = `جمع کل: ${totalAmount} تومان`;
    orderItems.appendChild(totalPriceElement);
}

function removeOrder(name) {
    orderList = orderList.filter(order => order.name !== name);
    localStorage.setItem('orders', JSON.stringify(orderList));
    renderOrders();
}

function removeOne(name) {
    let itemIndex = orderList.findIndex(order => order.name === name);
    if (itemIndex !== -1) {
        if (orderList[itemIndex].count > 1) {
            orderList[itemIndex].count--;
        } else {
            orderList.splice(itemIndex, 1);
        }
    }
    localStorage.setItem('orders', JSON.stringify(orderList));
    renderOrders();
}

document.getElementById('order-items').addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-order-button')) {
        let name = event.target.getAttribute('data-name');
        removeOrder(name);
    }
    if (event.target.classList.contains('remove-one-button')) {
        let name = event.target.getAttribute('data-name');
        removeOne(name);
    }
});

function addToOrder(itemName, itemPrice) {
    let existingIndex = orderList.findIndex(order => order.name === itemName);
    if (existingIndex !== -1) {
        orderList[existingIndex].count++;
    } else {
        orderList.push({ name: itemName, price: itemPrice, count: 1 });
    }
    localStorage.setItem('orders', JSON.stringify(orderList));
    renderOrders();
}

renderOrders();
