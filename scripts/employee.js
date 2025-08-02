

let employees = JSON.parse(localStorage.getItem('employees')) || [
    { name: 'علیرضا آذری', position: 'مدیر', phone: '09123456789' },
    { name: 'مهدی حسینی', position: 'گارسون', phone: '09121234567' }
];

let tbody = document.querySelector('tbody');

function renderEmployees() {
    tbody.innerHTML = '';
    employees.forEach((employee, index) => {
        let row = document.createElement('tr');
        row.innerHTML = `<td>${index + 1}</td><td>${employee.name}</td><td>${employee.position}</td><td>${employee.phone}</td>`;
        tbody.appendChild(row);
    });
}

function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
}

renderEmployees();

function isPhoneValid(phone) {
    return phone.length === 11 && /^\d+$/.test(phone);
}

document.getElementById('add-employee').addEventListener('click', () => {
    let name = prompt('نام کارکن را وارد کنید:');
    if (name === null) return;  
    let position = prompt('سمت کارکن را وارد کنید:');
    if (position === null) return;  
    let phone;
    do {
        phone = prompt('شماره تماس کارکن را وارد کنید:');
        if (phone === null) return;  
        if (!isPhoneValid(phone)) {
            alert('شماره باید 11 رقمی باشد.');
        }
    } while (!isPhoneValid(phone));
    employees.push({ name, position, phone });
    saveEmployees();
    renderEmployees();
});

document.getElementById('edit-employee').addEventListener('click', () => {
    let number = prompt('شماره کارکن برای ویرایش را وارد کنید:');
    if (number === null) return;  
    let index = parseInt(number) - 1;
    if (index >= 0 && index < employees.length) {
        let employee = employees[index];
        let newName = prompt('نام جدید:', employee.name);
        if (newName === null) return; 
        let newPosition = prompt('سمت جدید:', employee.position);
        if (newPosition === null) return;  
        let newPhone;
        do {
            newPhone = prompt('شماره تماس جدید:', employee.phone);
            if (newPhone === null) return;  
            if (!isPhoneValid(newPhone)) {
                alert('شماره باید 11 رقمی باشد.');
            }
        } while (!isPhoneValid(newPhone));
        employee.name = newName;
        employee.position = newPosition;
        employee.phone = newPhone;
        saveEmployees();
        renderEmployees();
    } else {
        alert('کارکن با این شماره یافت نشد.');
    }
});

document.getElementById('delete-employee').addEventListener('click', () => {
    let number = prompt('شماره کارکن برای حذف را وارد کنید:');
    if (number === null) return;  
    let index = parseInt(number) - 1;
    if (index >= 0 && index < employees.length) {
        employees.splice(index, 1);
        saveEmployees();
        renderEmployees();
    } else {
        alert('کارکن با این شماره یافت نشد.');
    }
});
