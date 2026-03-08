// ====== Khai báo dữ liệu ======

let employees = [];
let editId = null;


// ====== Lấy element ======

const form = document.getElementById("employeeForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const dateOfBirth = document.getElementById("dateOfBirth");
const position = document.getElementById("position");

const table = document.getElementById("employeeTable");

const employeeCount = document.getElementById("employeeCount");
const totalEmployee = document.getElementById("totalEmployee");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");


// ====== Format ngày ======

function formatDate(date) {

    let d = new Date(date);

    let day = String(d.getDate()).padStart(2, "0");
    let month = String(d.getMonth() + 1).padStart(2, "0");
    let year = d.getFullYear();

    return `${day}/${month}/${year}`;
}


// ====== Validation ======

function validateForm() {

    if (
        fullName.value === "" ||
        email.value === "" ||
        dateOfBirth.value === "" ||
        position.value === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin");
        return false;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        alert("Email không hợp lệ");
        return false;
    }

    return true;
}


// ====== Render danh sách ======

function renderEmployees() {

    table.innerHTML = "";

    employees.forEach((emp) => {

        let row = `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.fullName}</td>
            <td>${emp.email}</td>
            <td>${formatDate(emp.dateOfBirth)}</td>
            <td>${emp.position}</td>

            <td>
                <button onclick="editEmployee(${emp.id})">Sửa</button>
                <button onclick="deleteEmployee(${emp.id})">Xóa</button>
            </td>
        </tr>
        `;

        table.innerHTML += row;

    });

    updateStatistic();
}


// ====== Thống kê ======

function updateStatistic() {

    employeeCount.innerText = employees.length + " nhân viên";

    totalEmployee.innerText =
        "Tổng số nhân viên: " + employees.length;

}


// ====== Reset form ======

function resetForm() {

    form.reset();

    editId = null;

    formTitle.innerText = "Thêm Nhân Viên Mới";

    submitBtn.innerText = "Thêm Nhân Viên";

    cancelBtn.style.display = "none";

}


// ====== Thêm / cập nhật ======

form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!validateForm()) return;

    if (editId === null) {

        let newEmployee = {

            id: employees.length + 1,

            fullName: fullName.value,

            email: email.value,

            dateOfBirth: dateOfBirth.value,

            position: position.value

        };

        employees.push(newEmployee);

    } else {

        let emp = employees.find(e => e.id === editId);

        emp.fullName = fullName.value;
        emp.email = email.value;
        emp.dateOfBirth = dateOfBirth.value;
        emp.position = position.value;

    }

    renderEmployees();

    resetForm();

});


// ====== Sửa ======

function editEmployee(id) {

    let emp = employees.find(e => e.id === id);

    fullName.value = emp.fullName;
    email.value = emp.email;
    dateOfBirth.value = emp.dateOfBirth;
    position.value = emp.position;

    editId = id;

    formTitle.innerText = "Chỉnh Sửa Nhân Viên";

    submitBtn.innerText = "Cập Nhật";

    cancelBtn.style.display = "inline";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ====== Xóa ======

function deleteEmployee(id) {

    let emp = employees.find(e => e.id === id);

    let confirmDelete = confirm(
        "Bạn có chắc muốn xóa " + emp.fullName + "?"
    );

    if (!confirmDelete) return;

    employees = employees.filter(e => e.id !== id);

    renderEmployees();

    if (editId === id) {
        resetForm();
    }

}


// ====== Hủy chỉnh sửa ======

cancelBtn.addEventListener("click", function () {

    resetForm();

});