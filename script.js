 
// Update Total Users Count

function updateTotalUsers() {
    const tbody = document.querySelector(
        ".users-section tbody"
    );
const totalUsers = tbody.querySelectorAll(
    "tr:not(#emptyUsersMessage)"
).length;

    document.getElementById("totalUsers").textContent = totalUsers;

    const existingMessage = document.getElementById("emptyUsersMessage");

    if (totalUsers === 0) {
        if (!existingMessage) {
            const messageRow = document.createElement("tr");

            messageRow.id = "emptyUsersMessage";

            messageRow.innerHTML = `
                <td colspan="5" style="text-align: center;">
                    No users found.
                </td>
            `;

            tbody.appendChild(messageRow);
        }
    } else {
        if (existingMessage) {
            existingMessage.remove();
        }
    }
}
    


const addUserBtn = document.getElementById("addUserBtn");
const addUserForm = document.getElementById("addUserForm");

addUserBtn.addEventListener("click", function () {
    addUserForm.style.display = "block";
});


const saveUserBtn = document.getElementById("saveUserBtn");

saveUserBtn.addEventListener("click", function () {

    const name = document.getElementById("newUserName").value.trim();
    const email = document.getElementById("newUserEmail").value.trim();
    const status = document.getElementById("newUserStatus").value;

    const addUserError = document.getElementById("addUserError");

    if (name === "") {
        addUserError.textContent = "Please enter your name.";
        addUserError.style.display = "block";
        return;
    }

    if (email === "") {
        addUserError.textContent = "Please enter your email.";
        addUserError.style.display = "block";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        addUserError.textContent = "Please enter a valid email address.";
        addUserError.style.display = "block";
        return;
    }

    addUserError.textContent = "";
    addUserError.style.display = "none";
     
    
 
    const existingEmails = document.querySelectorAll(
    ".users-section tbody tr td:nth-child(2)"
);

const emailExists = Array.from(existingEmails).some((cell) => {
    return cell.textContent.trim().toLowerCase() === email.toLowerCase();
});


if (emailExists) {
    addUserError.textContent = "This email already exists!";
    addUserError.style.display = "block";
    return;
}

    const tableBody = document.querySelector(".users-section tbody");

    const newRow = document.createElement("tr");

    let statusClass = "";

    if (status === "Active") {
        statusClass = "active-status";
    } else if (status === "Pending") {
        statusClass = "pending-status";
    } else {
        statusClass = "inactive-status";
    }

    newRow.innerHTML = `
        <td></td>
        <td></td>
        <td><span class="status ${statusClass}"></span></td>
        <td>${new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        })}</td>
        <td> <button class="viewUserBtn">View</button>
            <button class="editUserBtn">Edit</button>
           <button class="deleteUserBtn">Delete</button>
        </td>
    `;

    newRow.cells[0].textContent = name;
    newRow.cells[1].textContent = email;
    newRow.cells[2].querySelector(".status").textContent = status;

    tableBody.appendChild(newRow);
    updateTotalUsers();

    document.getElementById("newUserName").value = "";
    document.getElementById("newUserEmail").value = "";
    addUserError.textContent = "";
    addUserError.style.display = "none";

    document.getElementById("addUserForm").style.display = "none";

    alert("User added successfully!");
});

// Edit User Functionality

const editUserForm = document.getElementById("editUserForm");

let selectedEditRow = null;


document.addEventListener("click", function (event) {

    if (event.target.classList.contains("editUserBtn")) {

        const row = event.target.closest("tr");

        selectedEditRow = row;

        const name = row.cells[0].textContent.trim();
        const email = row.cells[1].textContent.trim();
        const status = row.cells[2].textContent.trim();

        document.getElementById("editUserName").value = name;
        document.getElementById("editUserEmail").value = email;
        document.getElementById("editUserStatus").value = status;

        editUserForm.style.display = "block";

    }

});

// Save Changes Functionality

const updateUserBtn = document.getElementById("updateUserBtn");


updateUserBtn.addEventListener("click", function () {

    if (!selectedEditRow) {
        alert("Please select a user first!");
        return;
    }

    const updatedName = document.getElementById("editUserName").value.trim();
    const updatedEmail = document.getElementById("editUserEmail").value.trim();
    const updatedStatus = document.getElementById("editUserStatus").value;

    if (updatedName === "" || updatedEmail === "") {
        alert("Please fill all fields!");
        return;
    }

    const existingEmails = document.querySelectorAll(
        ".users-section tbody tr td:nth-child(2)"
    );

    const emailExists = Array.from(existingEmails).some((cell) => {
        return (
            cell !== selectedEditRow.cells[1] &&
            cell.textContent.trim().toLowerCase() === updatedEmail.toLowerCase()
        );
    });

    if (emailExists) {
        alert("This email already exists!");
        return;
    }

    let statusClass = "";

    if (updatedStatus === "Active") {
        statusClass = "active-status";
    } else if (updatedStatus === "Pending") {
        statusClass = "pending-status";
    } else {
        statusClass = "inactive-status";
    }

    selectedEditRow.cells[0].textContent = updatedName;
    selectedEditRow.cells[1].textContent = updatedEmail;

    const statusElement = selectedEditRow.cells[2].querySelector(".status");

    statusElement.textContent = updatedStatus;
    statusElement.className = "status " + statusClass;

    editUserForm.style.display = "none";

    selectedEditRow = null;

    alert("User updated successfully!");

});


// Cancel Edit Functionality
const cancelEditBtn = document.getElementById("cancelEditBtn");

cancelEditBtn.addEventListener("click", function () {

    editUserForm.style.display = "none";

    document.getElementById("editUserName").value = "";
    document.getElementById("editUserEmail").value = "";

    selectedEditRow = null;

});
// Cancel Add User Functionality

const cancelAddUserBtn = document.getElementById("cancelAddUserBtn");

cancelAddUserBtn.addEventListener("click", function () {

    addUserForm.style.display = "none";

    document.getElementById("newUserName").value = "";
    document.getElementById("newUserEmail").value = "";

    addUserError.textContent = "";
    addUserError.style.display = "none";

});

// Delete User Functionality

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("deleteUserBtn")) {

        const row = event.target.closest("tr");

        const confirmDelete = confirm(
            "Are you sure you want to delete this user?"
        );

      if (confirmDelete) {
    row.remove();

    updateTotalUsers();
    filterUsers();

    alert("User deleted successfully!");
}

    }

});

// View User Details Functionality

const viewUserModal = document.getElementById("viewUserModal");

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("viewUserBtn")) {

        const row = event.target.closest("tr");

        document.getElementById("viewUserName").textContent =
            row.cells[0].textContent.trim();

        document.getElementById("viewUserEmail").textContent =
            row.cells[1].textContent.trim();

        document.getElementById("viewUserStatus").textContent =
            row.cells[2].textContent.trim();

        document.getElementById("viewUserJoined").textContent =
            row.cells[3].textContent.trim();

        viewUserModal.classList.add("show");
    }

});

// Close View User Popup

const closeViewUserBtn = document.getElementById("closeViewUserBtn");

closeViewUserBtn.addEventListener("click", function () {

    viewUserModal.classList.remove("show");

});

// Search and Status Filter Functionality

const userSearch = document.getElementById("userSearch");
const userStatusFilter = document.getElementById("userStatusFilter");


function filterUsers() {

    const searchValue = userSearch.value.toLowerCase().trim();
    const selectedStatus = userStatusFilter.value;

    const tbody = document.querySelector(".users-section tbody");

    const rows = tbody.querySelectorAll(
        "tr:not(#emptyUsersMessage)"
    );

    let visibleUsers = 0;

    rows.forEach((row) => {

        const name = row.cells[0].textContent.toLowerCase();
        const email = row.cells[1].textContent.toLowerCase();
        const status = row.cells[2].textContent.trim();

        const matchesSearch =
            name.includes(searchValue) ||
            email.includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            status === selectedStatus;

        if (matchesSearch && matchesStatus) {
            row.style.display = "";
            visibleUsers++;
        } else {
            row.style.display = "none";
        }

    });

    let messageRow = document.getElementById("emptyUsersMessage");

    if (visibleUsers === 0) {

        if (!messageRow) {

            messageRow = document.createElement("tr");
            messageRow.id = "emptyUsersMessage";

            messageRow.innerHTML = `
                <td colspan="5" style="text-align:center;">
                    No users found.
                </td>
            `;

            tbody.appendChild(messageRow);
        }

    } else {

        if (messageRow) {
            messageRow.remove();
        }

    }

}

userSearch.addEventListener("input", filterUsers);

userStatusFilter.addEventListener("change", filterUsers);


// Revenue Analytics Chart

const revenueCanvas = document.getElementById("revenueChart");

if (revenueCanvas) {
    const revenueCtx = revenueCanvas.getContext("2d");

    new Chart(revenueCtx, {
        type: "line",

        data: {
            labels: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul"
            ],

            datasets: [{
                label: "Revenue ($)",
                data: [1200, 1900, 1500, 2500, 2200, 3000, 3800],
                borderColor: "#4f46e5",
                backgroundColor: "rgba(79, 70, 229, 0.1)",
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}


// Notification Button Functionality

const notificationBtn = document.getElementById("notificationBtn");

if (notificationBtn) {
    notificationBtn.addEventListener("click", function () {
        alert("You have no new notifications!");
    });
}

// Sidebar Navigation Functionality

const sidebarLinks = document.querySelectorAll(".sidebar nav a");

sidebarLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        sidebarLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});