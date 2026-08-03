const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const studentCount = document.getElementById("studentCount");
const successAlert = document.getElementById("successAlert");

let editRow = null;

loadData();

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const fullName =
        document.getElementById("fullName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const course =
        document.getElementById("course").value.trim();

    clearErrors();

    let isValid = true;

    if (fullName === "") {
        document.getElementById("nameError").textContent =
            "Name is required";
        isValid = false;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email";
        isValid = false;
    }

    const phonePattern =
        /^[0-9]{11}$/;

    if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").textContent =
            "Phone must contain 11 digits";
        isValid = false;
    }

    if (course === "") {
        document.getElementById("courseError").textContent =
            "Course is required";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    if (editRow) {

        editRow.cells[0].textContent = fullName;
        editRow.cells[1].textContent = email;
        editRow.cells[2].textContent = phone;
        editRow.cells[3].textContent = course;

        editRow = null;

    } else {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${fullName}</td>
            <td>${email}</td>
            <td>${phone}</td>
            <td>${course}</td>

            <td>
                <button
                class="btn btn-edit btn-sm editBtn">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                class="btn btn-delete btn-sm deleteBtn">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    }

    saveData();

    updateCount();

    form.reset();

    successAlert.classList.remove("d-none");

    setTimeout(() => {
        successAlert.classList.add("d-none");
    }, 2000);

});

tableBody.addEventListener("click", function (e) {

    if (e.target.closest(".deleteBtn")) {

        if (confirm("Delete this student record?")) {

            e.target.closest("tr").remove();

            saveData();

            updateCount();
        }
    }

    if (e.target.closest(".editBtn")) {

        editRow = e.target.closest("tr");

        document.getElementById("fullName").value =
            editRow.cells[0].textContent;

        document.getElementById("email").value =
            editRow.cells[1].textContent;

        document.getElementById("phone").value =
            editRow.cells[2].textContent;

        document.getElementById("course").value =
            editRow.cells[3].textContent;
    }

});

searchInput.addEventListener("keyup", function () {

    const value =
        searchInput.value.toLowerCase();

    const rows =
        tableBody.querySelectorAll("tr");

    rows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";
    });

});

function clearErrors() {

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("courseError").textContent = "";
}

function updateCount() {

    studentCount.textContent =
        tableBody.querySelectorAll("tr").length;
}

function saveData() {

    localStorage.setItem(
        "students",
        tableBody.innerHTML
    );
}

function loadData() {

    tableBody.innerHTML =
        localStorage.getItem("students") || "";

    updateCount();
}