 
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


// Revenue Analytics Chart - No external library needed

const revenueCanvas = document.getElementById("revenueChart");

if (revenueCanvas) {
    const ctx = revenueCanvas.getContext("2d");

    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
    const values = [1200, 1900, 1500, 2500, 2200, 3000, 3800];

    function drawRevenueChart() {
        const width = revenueCanvas.clientWidth || 600;
        const height = revenueCanvas.clientHeight || 300;
        const ratio = window.devicePixelRatio || 1;

        revenueCanvas.width = width * ratio;
        revenueCanvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const left = 50;
        const right = width - 20;
        const top = 20;
        const bottom = height - 35;

        const maxValue = 4000;
        const chartHeight = bottom - top;
        const chartWidth = right - left;

        // Grid lines and Y-axis labels
        ctx.font = "12px Arial";
        ctx.fillStyle = "#64748b";
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const y = bottom - (chartHeight / 4) * i;

            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(right, y);
            ctx.stroke();

            ctx.fillText("$" + (i * 1000), 5, y + 4);
        }

        const points = values.map((value, index) => ({
            x: left + (chartWidth / (values.length - 1)) * index,
            y: bottom - (value / maxValue) * chartHeight
        }));

        // Area fill
        ctx.beginPath();
        ctx.moveTo(points[0].x, bottom);

        points.forEach(point => {
            ctx.lineTo(point.x, point.y);
        });

        ctx.lineTo(points[points.length - 1].x, bottom);
        ctx.closePath();

        ctx.fillStyle = "rgba(79, 70, 229, 0.12)";
        ctx.fill();

        // Revenue line
        ctx.beginPath();
        points.forEach((point, index) => {
            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        });

        ctx.strokeStyle = "#4f46e5";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Points and month labels
        points.forEach((point, index) => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = "#4f46e5";
            ctx.fill();

            ctx.fillStyle = "#64748b";
            ctx.textAlign = "center";
            ctx.fillText(labels[index], point.x, height - 10);
        });
    }

    drawRevenueChart();
    window.addEventListener("resize", drawRevenueChart);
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