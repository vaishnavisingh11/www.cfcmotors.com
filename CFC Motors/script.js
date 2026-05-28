
// ==============================
// PAGE LOAD
// ==============================

window.onload = function () {

    displayCars();

    if (document.getElementById("carDetails")) {
        loadCarDetails();
    }
};

// ==============================
// EXPLORE BUTTON
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const exploreBtn = document.querySelector(".explore-btn");

    if (exploreBtn) {

        exploreBtn.addEventListener("click", () => {

            window.location.href = "cars.html";

        });
    }
});

// ==============================
// SIDEBAR
// ==============================

function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
        sidebar.classList.toggle("active");
    }
}

// ==============================
// DARK / LIGHT MODE
// ==============================

function toggleTheme() {

    document.body.classList.toggle("light-mode");

    // SAVE THEME
    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");
    }
}

// LOAD SAVED THEME

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");
}

// ==============================
// SEARCH CARS
// ==============================

function searchCars() {

    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(
        ".car-card, .saved-car, .viewed-car, .cart-item, .card"
    );

    cards.forEach((card) => {

        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";
        }
    });
}

// ==============================
// OPEN CAR DETAILS
// ==============================

function openCar(id) {

    localStorage.setItem("selectedCarId", id);

    window.location.href = "carsdetail.html";
}

// ==============================
// LOAD CAR DETAILS
// ==============================

function loadCarDetails() {

    let id = localStorage.getItem("selectedCarId");

    if (!id) return;

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let car = cars.find(c => c.id == id);

    let container = document.getElementById("carDetails");

    if (!car || !container) return;

    container.innerHTML = `

        <div class="car-detail">

            <img src="${car.image}" alt="${car.name}">

            <h1>${car.name}</h1>

            <h2>${car.price}</h2>

            <p>
                Year : ${car.year}
            </p>

            <p>
                Fuel : ${car.fuel}
            </p>

            <p>
                Transmission : ${car.transmission}
            </p>

            <p>
                Location : ${car.location}
            </p>

            <br>

            <button onclick="window.location.href='contact.html'">
                Contact Seller
            </button>

        </div>
    `;
}

// ==============================
// ADD CAR
// ==============================

function addCar() {

    let carName =
        document.getElementById("carName").value;

    let carPrice =
        document.getElementById("carPrice").value;

    let carYear =
        document.getElementById("carYear").value;

    let fuelType =
        document.getElementById("fuelType").value;

    let transmission =
        document.getElementById("transmission").value;

    let carLocation =
        document.getElementById("carLocation").value;

    let carImage =
        document.getElementById("carImage").value;

    if (
        carName === "" ||
        carPrice === "" ||
        carYear === "" ||
        fuelType === "" ||
        transmission === "" ||
        carLocation === "" ||
        carImage === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    let cars =
        JSON.parse(localStorage.getItem("cars")) || [];

    let newCar = {

        id: Date.now(),

        name: carName,

        price: carPrice,

        year: carYear,

        fuel: fuelType,

        transmission: transmission,

        location: carLocation,

        image: carImage
    };

    cars.push(newCar);

    localStorage.setItem(
        "cars",
        JSON.stringify(cars)
    );

    alert("Car Added Successfully");

    window.location.href = "cars.html";
}

// ==============================
// DISPLAY CARS
// ==============================

function displayCars() {

    let cars =
        JSON.parse(localStorage.getItem("cars")) || [];

    let container =
        document.getElementById("carList");

    if (!container) return;

    container.innerHTML = "";

    cars.forEach((car) => {

        container.innerHTML += `

            <div class="car-card"
                 onclick="openCar(${car.id})">

                <img src="${car.image}"
                     alt="${car.name}">

                <h3>${car.name}</h3>

                <p>${car.price}</p>

            </div>
        `;
    });
}

// ==============================
// LOGIN
// ==============================

function login() {

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if (
        username === "" ||
        password === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    alert("Login Successful");

    window.location.href = "index.html";
}

// ==============================
// LOGIN WITH PHONE
// ==============================

function loginWithPhone() {

    alert("Phone Login Coming Soon");
}

// ==============================
// LOGIN WITH GOOGLE
// ==============================

function loginWithGoogle() {

    alert("Google Login Coming Soon");
}

// ==============================
// SIGNUP
// ==============================

function signup() {

    let fullname =
        document.getElementById("fullname").value;

    let username =
        document.getElementById("username").value;

    let mobile =
        document.getElementById("mobileNumber").value;

    let email =
        document.getElementById("email").value;

    let password =
        document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

    if (
        fullname === "" ||
        username === "" ||
        mobile === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    if (password !== confirmPassword) {

        alert("Passwords do not match");

        return;
    }

    alert("Account Created Successfully");

    window.location.href = "login.html";
}

// ==============================
// LOGOUT
// ==============================

function logout() {

    localStorage.removeItem("authToken");

    alert("Logged Out Successfully");

    window.location.href = "login.html";
}
