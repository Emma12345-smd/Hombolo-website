
/* =====================================
   HOMBOLO HIGH SCHOOL
   JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =====================================
   2. STORAGE CONFIGURATION
===================================== */

const USERS_KEY = "hombolo_students";
const SESSION_KEY = "hombolo_session";


function getUsers() {

    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch (error) {
        return [];
    }

}


function saveUsers(users) {

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

}


/* =====================================
   3. ELEMENTS
===================================== */

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const logoutBtn = document.getElementById("logoutBtn");

const studentDashboard = document.getElementById("studentDashboard");

const studentInformation = document.getElementById("studentInformation");


/* =====================================
   4. STUDENT REGISTRATION
===================================== */

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName =
            document.getElementById("fullName").value.trim();

        const studentNumber =
            document.getElementById("studentNumber").value.trim();

        const gender =
            document.getElementById("gender").value;

        const dateOfBirth =
            document.getElementById("dateOfBirth").value;

        const studentClass =
            document.getElementById("studentClass").value;

        const email =
            document.getElementById("registerEmail").value.trim().toLowerCase();

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        // Validate password

        if (password.length < 8) {

            alert("Password must contain at least 8 characters.");

            return;

        }


        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;

        }


        const users = getUsers();


        // Check duplicate email

        const emailExists = users.some(user =>
            user.email === email
        );


        if (emailExists) {

            alert("This email is already registered.");

            return;

        }


        // Check duplicate registration number

        const numberExists = users.some(user =>
            user.studentNumber.toLowerCase() === studentNumber.toLowerCase()
        );


        if (numberExists) {

            alert("This registration number already exists.");

            return;

        }


        // Create student account

        const newStudent = {

            id: "STU" + Date.now(),

            fullName: fullName,

            studentNumber: studentNumber,

            gender: gender,

            dateOfBirth: dateOfBirth,

            studentClass: studentClass,

            email: email,

            // Demo only: never store real passwords in LocalStorage.
            password: password

        };


        users.push(newStudent);

        saveUsers(users);


        alert("Registration successful! You can now login.");

        registerForm.reset();

        document.getElementById("login").scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* =====================================
   5. STUDENT LOGIN
===================================== */

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const email =
            document.getElementById("loginEmail").value.trim().toLowerCase();

        const password =
            document.getElementById("loginPassword").value;


        const users = getUsers();


        const student = users.find(user =>

            user.email === email &&
            user.password === password

        );


        if (!student) {

            alert("Invalid email address or password.");

            return;

        }


        // Save current session

        const session = {

            studentId: student.id

        };


        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify(session)
        );


        alert("Login successful. Welcome " + student.fullName);


        loginForm.reset();

        showDashboard();

    });

}


/* =====================================
   6. DISPLAY STUDENT DASHBOARD
===================================== */

function showDashboard() {

    const session = JSON.parse(
        localStorage.getItem(SESSION_KEY)
    );


    if (!session) {

        hideDashboard();

        return;

    }


    const users = getUsers();


    const student = users.find(user =>

        user.id === session.studentId

    );


    if (!student) {

        localStorage.removeItem(SESSION_KEY);

        hideDashboard();

        return;

    }


    studentDashboard.style.display = "block";


    studentInformation.innerHTML = `

        <h3>Welcome, ${escapeHTML(student.fullName)}</h3>

        <p><strong>Student Number:</strong>
        ${escapeHTML(student.studentNumber)}</p>

        <p><strong>Gender:</strong>
        ${escapeHTML(student.gender)}</p>

        <p><strong>Class:</strong>
        ${escapeHTML(student.studentClass)}</p>

        <p><strong>Email:</strong>
        ${escapeHTML(student.email)}</p>

        <p><strong>Account:</strong> Logged In</p>

    `;

}


/* =====================================
   7. SAFE HTML OUTPUT
===================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return entities[character];

    });

}


/* =====================================
   8. HIDE DASHBOARD
===================================== */

function hideDashboard() {

    if (studentDashboard) {

        studentDashboard.style.display = "none";

    }

}


/* =====================================
   9. STUDENT LOGOUT
===================================== */

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem(SESSION_KEY);

        hideDashboard();

        alert("You have logged out successfully.");

        document.getElementById("home").scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* =====================================
   10. CHECK EXISTING SESSION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    showDashboard();

});


/* =====================================
   END OF HOMBOLO HIGH SCHOOL JS
===================================== */
