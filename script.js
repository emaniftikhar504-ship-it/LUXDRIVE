
const cars = [
    {
        name: "Mercedes-Benz C-Class",
        year: 2025,
        price: "$48,000",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000",
        engine: "2.0L Turbocharged",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "250 km/h",
        description: "A perfect combination of luxury, comfort and modern technology."
    },
    {
        name: "BMW M4 Competition",
        year: 2025,
        price: "$82,000",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
        engine: "3.0L Twin-Turbo",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "290 km/h",
        description: "A powerful sports coupe designed for exceptional performance."
    },
    {
        name: "Porsche 911",
        year: 2025,
        price: "$125,000",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000",
        engine: "3.0L Twin-Turbo",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "293 km/h",
        description: "Iconic sports car engineering with timeless Porsche design."
    },
    {
        name: "Audi R8",
        year: 2024,
        price: "$158,000",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1000",
        engine: "5.2L V10",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "330 km/h",
        description: "An extraordinary supercar combining advanced technology and performance."
    },
    {
        name: "Range Rover Sport",
        year: 2025,
        price: "$95,000",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        engine: "3.0L Turbocharged",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "225 km/h",
        description: "Premium SUV comfort with impressive road presence."
    },
    {
        name: "Ford Mustang GT",
        year: 2025,
        price: "$46,000",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=1000",
        engine: "5.0L V8",
        transmission: "Manual",
        fuel: "Petrol",
        speed: "250 km/h",
        description: "An American muscle car with bold styling and thrilling performance."
    },
    {
        name: "Lamborghini Huracan",
        year: 2024,
        price: "$245,000",
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1000",
        engine: "5.2L V10",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "325 km/h",
        description: "A stunning Italian supercar built for extraordinary driving experiences."
    },
    {
        name: "Toyota Supra",
        year: 2025,
        price: "$57,000",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000",
        engine: "3.0L Turbocharged",
        transmission: "Automatic",
        fuel: "Petrol",
        speed: "250 km/h",
        description: "A legendary sports car with modern engineering and bold character."
    },
    {
        name: "Tesla Model S",
        year: 2025,
        price: "$75,000",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1000",
        engine: "Dual Electric Motor",
        transmission: "Single-Speed",
        fuel: "Electric",
        speed: "250 km/h",
        description: "An innovative electric sedan combining technology and performance."
    }
];


// DISPLAY ALL CARS

const carGrid = document.getElementById("carGrid");

cars.forEach((car, index) => {

    const card = document.createElement("div");

    card.className = "car-card";

    card.innerHTML = `
        <div class="car-image">
            <img src="${car.image}" alt="${car.name}"
                 loading="lazy"
                 onerror="this.alt='Car image unavailable'">
            <span class="car-number">0${index + 1}</span>
        </div>

        <div class="car-info">
            <p class="car-year">${car.year} MODEL</p>

            <h3>${car.name}</h3>

            <div class="car-bottom">
                <span class="car-price">${car.price}</span>

                <button class="details-btn"
                    onclick="showDetails(${index})">
                    View Details ↗
                </button>
            </div>
        </div>
    `;

    carGrid.appendChild(card);

});


// SHOW CAR DETAILS

function showDetails(index) {

    const car = cars[index];

    const modal = document.getElementById("carModal");

    const modalDetails = document.getElementById("modalDetails");

    modalDetails.innerHTML = `
        <img src="${car.image}" alt="${car.name}"
             style="width:100%; max-height:230px; object-fit:contain; background:#222; margin-bottom:20px;">

        <p class="tagline">${car.year} PREMIUM MODEL</p>

        <h2>${car.name}</h2>

        <h3 style="color:#d6ad60; margin-bottom:20px;">
            ${car.price}
        </h3>

        <p><strong>Engine:</strong> ${car.engine}</p>

        <p><strong>Transmission:</strong> ${car.transmission}</p>

        <p><strong>Fuel Type:</strong> ${car.fuel}</p>

        <p><strong>Top Speed:</strong> ${car.speed}</p>

        <p style="margin-top:20px;">
            ${car.description}
        </p>

        <a href="mailto:emaniftikhar504@gmail.com?subject=Inquiry about ${encodeURIComponent(car.name)}"
           class="primary-btn"
           style="margin-top:20px;">
           Contact About This Car ↗
        </a>
    `;

    modal.classList.add("active");

}


// CLOSE MODAL

const closeModal = document.getElementById("closeModal");

const carModal = document.getElementById("carModal");

closeModal.addEventListener("click", () => {
    carModal.classList.remove("active");
});


// CLOSE MODAL WHEN CLICKING OUTSIDE

carModal.addEventListener("click", (event) => {

    if (event.target === carModal) {
        carModal.classList.remove("active");
    }

});


// CLOSE MODAL WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        carModal.classList.remove("active");
    }

});
