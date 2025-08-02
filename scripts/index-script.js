
    let hamburgerMenu = document.getElementById('hamburger-menu');
    let menuOverlay = document.getElementById('menu-overlay');
    let menu = document.getElementById('menu');

    function openMenu() {
      hamburgerMenu.classList.add('open');
      menuOverlay.classList.add('open');
      menu.classList.add('open');
    }

    function closeMenu() {
      hamburgerMenu.classList.remove('open');
      menuOverlay.classList.remove('open');
      menu.classList.remove('open');
    }

    hamburgerMenu.addEventListener('click', () => {
       if (hamburgerMenu.classList.contains('open')) {
          closeMenu();
       } else {
          openMenu();
       }
    });

    menuOverlay.addEventListener('click', () => {
      closeMenu();
    });

    menu.addEventListener('click', (event) => {
      event.stopPropagation();
    });

    let orderList = JSON.parse(localStorage.getItem('orders')) || [];

    function addToOrder(itemName, itemPrice) {
        orderList.push({ name: itemName, price: itemPrice });
        localStorage.setItem('orders', JSON.stringify(orderList));
    }

    document.querySelectorAll('.add-to-order-button').forEach(button => {
        button.addEventListener('click', () => {
        let itemName = button.previousElementSibling.textContent.split(':')[0].trim();
        let itemPrice = button.previousElementSibling.textContent.split(':')[1].trim();
        addToOrder(itemName, itemPrice);
    });
});

    
document.querySelector('.order').addEventListener('click', () => {
  if (orderList.length > 0) {
      alert('سفارش شما با موفقیت ثبت شد.');
      orderList = [];
      localStorage.setItem('orders', JSON.stringify(orderList));
      renderOrders();
      updateOrderCount();
  } else {
      alert('سفارشی برای ثبت وجود ندارد.');
  }
});


function openReservationForm() {
  var reservationForm = document.getElementById("reservation-form");
  reservationForm.style.display = "block";
}

function reserveTable() {
  var customerName = document.getElementById("customer-name").value;
  var reservationDate = document.getElementById("reservation-date").value;
  var reservationTime = document.getElementById("reservation-time").value;

  var reservationData = {
      name: customerName,
      date: reservationDate,
      time: reservationTime
  };
  localStorage.setItem("reservationData", JSON.stringify(reservationData));


  var reservationForm = document.getElementById("reservation-form");
  reservationForm.style.display = "none";
}

let reservations = JSON.parse(localStorage.getItem('reservations')) || [];


function reserveTable() {
    let customerName = document.getElementById('customer-name').value;
    let reservationDate = document.getElementById('reservation-date').value;
    let reservationTime = document.getElementById('reservation-time').value;
    
    reservations.push({ name: customerName, date: reservationDate, time: reservationTime });
    
    localStorage.setItem('reservations', JSON.stringify(reservations));

    alert("میز با موفقیت برای " + customerName + " در تاریخ " + reservationDate + " و ساعت " + reservationTime + " رزرو شد!");
}

function reserveTable() {
  let customerName = document.getElementById('customer-name').value;
  let reservationDate = document.getElementById('reservation-date').value;
  let reservationTime = document.getElementById('reservation-time').value;
  
 
  if (!customerName || !reservationDate || !reservationTime) {
      alert("لطفاً تمام فیلدها را پر کنید!");
      return; 
  }

 
  reservations.push({ name: customerName, date: reservationDate, time: reservationTime });
  

  localStorage.setItem('reservations', JSON.stringify(reservations));


  alert("میز با موفقیت برای " + customerName + " در تاریخ " + reservationDate + " و ساعت " + reservationTime + " رزرو شد!");
}


function showReservations() {
  let reservations = JSON.parse(localStorage.getItem('reservations'));

  if (!reservations || reservations.length === 0) {
      alert("هیچ رزروی یافت نشد!");
      return;
  }

  let popupWindow = window.open("", "رزروها", "width=600,height=400");
  popupWindow.document.write("<h2>لیست رزروها</h2>");
  popupWindow.document.write("<ul>");
  reservations.forEach(function(reservation) {
      popupWindow.document.write("<li>" + reservation.name + " - " + reservation.date + " - " + reservation.time + "</li>");
  });
  popupWindow.document.write("</ul>");
}


document.getElementById('manage-employees-btn').addEventListener('click', function() {
  window.location.href = 'employee.html';
});


