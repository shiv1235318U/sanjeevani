
const appointmentDoctors = [
    { name: "Dr. Ananya Reddy", specialty: "Cardiologist", fee: 500, avatar: "👨‍⚕️", rating: 4.9 },
    { name: "Dr. Vikram Singh", specialty: "General Physician", fee: 300, avatar: "👩‍⚕️", rating: 4.8 },
    { name: "Dr. Suresh Patel", specialty: "Neurologist", fee: 600, avatar: "👨‍⚕️", rating: 4.9 },
    { name: "Dr. Meera Iyer", specialty: "Dermatologist", fee: 400, avatar: "👩‍⚕️", rating: 4.7 },
    { name: "Dr. Arun Kumar", specialty: "Orthopedic", fee: 550, avatar: "👨‍⚕️", rating: 4.8 },
    { name: "Dr. Priya Menon", specialty: "Pediatrician", fee: 350, avatar: "👩‍⚕️", rating: 4.9 }
];

const consultationDoctors = [
    { name: "Dr. Meera Iyer", specialty: "Cardiologist", fee: 499, avatar: "👨‍⚕️", busy: ["10:00 AM", "01:00 PM", "04:00 PM"] },
    { name: "Dr. Arvind Nair", specialty: "General Physician", fee: 299, avatar: "👩‍⚕️", busy: ["09:00 AM", "12:00 PM", "03:00 PM"] },
    { name: "Dr. Kavya Sharma", specialty: "Neurologist", fee: 599, avatar: "👨‍⚕️", busy: ["11:00 AM", "02:00 PM", "05:00 PM"] },
    { name: "Dr. Ravi Desai", specialty: "Dermatologist", fee: 399, avatar: "👩‍⚕️", busy: ["10:00 AM", "01:00 PM", "06:00 PM"] }
];

const consultationHours = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
    "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
];

const doctorSchedules = {
    "Dr. Ananya Reddy": {
        specialty: "Cardiologist",
        slots: ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:30 PM", "06:00 PM"],
        busy: { 0: ["09:00 AM", "02:00 PM"], 1: ["10:30 AM"], 2: ["12:00 PM", "06:00 PM"], 3: ["04:30 PM"], 4: ["09:00 AM"], 5: ["02:00 PM"], 6: ["10:30 AM"] }
    },
    "Dr. Vikram Singh": {
        specialty: "General Physician",
        slots: ["08:30 AM", "10:00 AM", "11:30 AM", "01:30 PM", "03:30 PM", "05:00 PM"],
        busy: { 0: ["10:00 AM"], 1: ["08:30 AM", "03:30 PM"], 2: ["11:30 AM"], 3: ["01:30 PM"], 4: ["05:00 PM"], 5: ["10:00 AM"], 6: ["03:30 PM"] }
    },
    "Dr. Suresh Patel": {
        specialty: "Neurologist",
        slots: ["09:30 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:30 PM"],
        busy: { 0: ["11:00 AM"], 1: ["03:00 PM"], 2: ["09:30 AM"], 3: ["05:30 PM"], 4: ["01:00 PM"], 5: ["11:00 AM"], 6: ["03:00 PM"] }
    },
    "Dr. Meera Iyer": {
        specialty: "Dermatologist",
        slots: ["09:00 AM", "11:30 AM", "01:30 PM", "04:00 PM", "06:30 PM"],
        busy: { 0: ["09:00 AM"], 1: ["01:30 PM"], 2: ["06:30 PM"], 3: ["11:30 AM"], 4: ["04:00 PM"], 5: ["09:00 AM"], 6: ["01:30 PM"] }
    },
    "Dr. Arun Kumar": {
        specialty: "Orthopedic",
        slots: ["09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "06:00 PM"],
        busy: { 0: ["10:30 AM"], 1: ["12:00 PM"], 2: ["02:30 PM"], 3: ["09:00 AM"], 4: ["06:00 PM"], 5: ["04:00 PM"], 6: ["12:00 PM"] }
    },
    "Dr. Priya Menon": {
        specialty: "Pediatrician",
        slots: ["08:30 AM", "10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:30 PM"],
        busy: { 0: ["08:30 AM"], 1: ["11:30 AM"], 2: ["01:00 PM"], 3: ["05:30 PM"], 4: ["10:00 AM"], 5: ["03:00 PM"], 6: ["08:30 AM"] }
    }
};

function openPage(pageName) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active-page"));
    const selected = document.getElementById("page-" + pageName);
    if (selected) selected.classList.add("active-page");

    document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
    const active = document.querySelector(`.nav-link[data-page="${pageName}"]`);
    if (active) active.classList.add("active");

    const titles = {
        dashboard: "Sanjeevani - Dashboard",
        doctors: "Sanjeevani - Doctors",
        services: "Sanjeevani - Services",
        medicines: "Sanjeevani - Medicines",
        appointments: "Sanjeevani - Appointments",
        about: "Sanjeevani - About"
    };
    document.title = titles[pageName] || "Sanjeevani Healthcare";
    document.getElementById("sidebar").classList.remove("open");
    history.pushState({ page: pageName }, "", "#" + pageName);
}

function openPageWithoutHistory(pageName) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active-page"));
    const selected = document.getElementById("page-" + pageName);
    if (selected) selected.classList.add("active-page");
    document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
    const active = document.querySelector(`.nav-link[data-page="${pageName}"]`);
    if (active) active.classList.add("active");
}

window.addEventListener("popstate", () => {
    const page = location.hash.replace("#", "");
    openPageWithoutHistory(page && document.getElementById("page-" + page) ? page : "dashboard");
});

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}


function showEmergencyContacts() {
    document.getElementById("emergency-overlay").classList.add("show");
    document.getElementById("emergency-modal").classList.add("open");
}

function closeEmergencyContacts() {
    document.getElementById("emergency-overlay").classList.remove("show");
    document.getElementById("emergency-modal").classList.remove("open");
}


function renderDoctors() {
    const grid = document.getElementById("doctor-grid");
    grid.innerHTML = appointmentDoctors.map((doctor, index) => `
        <div class="doctor-card">
            <div class="doctor-image ${['blue-bg','green-bg','purple-bg','orange-bg','cyan-bg','blue-bg'][index % 6]}">${doctor.avatar}</div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <span>${doctor.specialty}</span>
                <div class="doctor-fee">₹${doctor.fee} / visit</div>
                <div class="rating">★★★★★ <small>${doctor.rating}</small></div>
                <button onclick="openBooking('${doctor.name}','${doctor.specialty}',${doctor.fee})">Book Appointment</button>
            </div>
        </div>
    `).join("");
}


let bookingState = { doctor: "", specialty: "", fee: 0, date: null, time: null };

function openBooking(name, specialty, fee) {
    bookingState = { doctor: name, specialty, fee, date: null, time: null };
    document.getElementById("booking-doctor").textContent = name;
    document.getElementById("booking-specialty").textContent = specialty;
    document.getElementById("booking-overlay").classList.add("show");
    document.getElementById("booking-modal").classList.add("open");
    renderBookingDates();
    document.getElementById("time-grid").innerHTML = '<p style="grid-column:1/-1;color:#839099;font-size:10px">Select a date to see available times.</p>';
    document.getElementById("selected-date-label").textContent = "Select a date";
    document.getElementById("booking-selected-slot").textContent = "Choose a date and time";
    document.getElementById("confirm-booking").disabled = true;
}

function closeBooking() {
    document.getElementById("booking-overlay").classList.remove("show");
    document.getElementById("booking-modal").classList.remove("open");
}

function formatBookingDate(date) {
    const day = date.toLocaleDateString("en-IN", { weekday: "short" });
    const month = date.toLocaleDateString("en-IN", { month: "short" });
    return { day, month, date: String(date.getDate()).padStart(2, "0") };
}

function renderBookingDates() {
    const box = document.getElementById("date-selector");
    box.innerHTML = "";
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const info = formatBookingDate(date);
        const button = document.createElement("button");
        button.className = "date-option";
        button.innerHTML = `<small>${info.day}</small><strong>${info.date}</strong><span>${info.month}</span>`;
        button.onclick = () => selectBookingDate(date, button);
        box.appendChild(button);
    }
}

function selectBookingDate(date, button) {
    document.querySelectorAll(".date-option").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    bookingState.date = date;
    bookingState.time = null;
    const info = formatBookingDate(date);
    document.getElementById("selected-date-label").textContent = `${info.day}, ${info.date} ${info.month}`;
    renderTimeSlots(date);
    document.getElementById("booking-selected-slot").textContent = "Choose a time";
    document.getElementById("confirm-booking").disabled = true;
}

function renderTimeSlots(date) {
    const doctor = doctorSchedules[bookingState.doctor];
    if (!doctor) return;
    const dayBusy = doctor.busy[date.getDay()] || [];
    const box = document.getElementById("time-grid");
    box.innerHTML = "";
    doctor.slots.forEach(time => {
        const button = document.createElement("button");
        button.className = "time-slot";
        button.textContent = time;
        if (dayBusy.includes(time)) {
            button.classList.add("unavailable");
            button.disabled = true;
            button.textContent = time + " • Full";
        } else {
            button.onclick = () => selectBookingTime(time, button);
        }
        box.appendChild(button);
    });
}

function selectBookingTime(time, button) {
    document.querySelectorAll(".time-slot").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    bookingState.time = time;
    const info = formatBookingDate(bookingState.date);
    document.getElementById("booking-selected-slot").textContent = `${info.day}, ${info.date} ${info.month} • ${time}`;
    document.getElementById("confirm-booking").disabled = false;
}

function confirmBooking() {
    if (!bookingState.date || !bookingState.time) return;
    const info = formatBookingDate(bookingState.date);
    const newId = "appt-" + Date.now();
    const card = document.createElement("div");
    card.className = "appointment-card";
    card.dataset.appointmentId = newId;
    card.innerHTML = `
        <div class="appointment-date"><strong>${info.date}</strong><span>${info.month.toUpperCase()}</span></div>
        <div class="appointment-info">
            <h3>${bookingState.doctor}</h3>
            <p>🩺 ${bookingState.specialty}</p>
            <small>${bookingState.time} • In-Person Visit • ₹${bookingState.fee}</small>
        </div>
        <span class="appointment-status">Upcoming</span>
        <button class="cancel-appointment" onclick="cancelAppointment('${newId}')">Cancel</button>
    `;
    document.getElementById("appointment-list").appendChild(card);
    document.getElementById("no-appointments").classList.remove("show");
    updateAppointmentCount();
    closeBooking();
    showToast(`Appointment booked for ${info.date} ${info.month} at ${bookingState.time}`);
    setTimeout(() => openPage("appointments"), 400);
}


function searchMedicines() {
    const search = document.getElementById("medicine-search").value.toLowerCase().trim();
    document.querySelectorAll(".medicine-card").forEach(p => {
        p.style.display = p.dataset.name.toLowerCase().includes(search) ? "" : "none";
    });
}

function filterMedicines(category, btn) {
    document.querySelectorAll(".category").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".medicine-card").forEach(p => {
        p.style.display = category === "all" || p.dataset.category === category ? "" : "none";
    });
}


let cart = [];

function addToCart(name, price) {
    const existing = cart.find(i => i.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
    updateOrderCount();
    showToast(name + " added to cart");
}

function updateCart() {
    const count = cart.reduce((t, i) => t + i.quantity, 0);
    const total = cart.reduce((t, i) => t + i.price * i.quantity, 0);
    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = "₹" + total;
    const box = document.getElementById("cart-items");
    if (!cart.length) {
        box.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add healthcare products to your cart.</p>
            </div>
        `;
        return;
    }
    box.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>
            <div class="quantity">
                <button onclick="changeQuantity(${index},-1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index},1)">+</button>
            </div>
        </div>
    `).join("");
}

function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    updateCart();
    updateOrderCount();
}

function openCart() {
    document.getElementById("cart").classList.add("open");
    document.getElementById("cart-overlay").classList.add("show");
}

function closeCart() {
    document.getElementById("cart").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("show");
}

function checkout() {
    if (!cart.length) {
        showToast("Your cart is empty");
        return;
    }
    showToast("Checkout opened");
}

function updateOrderCount() {
    const count = cart.reduce((t, i) => t + i.quantity, 0);
    document.getElementById("order-count").textContent = count + " Active";
}


const serviceData = {
    consultation: {
        title: "Online Consultation",
        category: "DOCTOR CONSULTATION",
        icon: "🩺",
        description: "Talk to an available doctor online and book an hourly consultation for today. Select a doctor, choose an open time slot and see the consultation charge before booking.",
        features: [
            "Choose from available doctors",
            "Book an hourly slot for today",
            "See the consultation charge",
            "Get your appointment added to Appointments"
        ],
        action: "Start Consultation"
    }
};

function openServicePanel(name) {
    const s = serviceData[name];
    if (!s) return;
    document.getElementById("service-panel-title").textContent = s.title;
    document.getElementById("service-panel-category").textContent = s.category;
    document.getElementById("service-panel-icon").textContent = s.icon;
    document.getElementById("service-panel-description").textContent = s.description;
    document.getElementById("service-action-button").textContent = s.action + " →";
    document.getElementById("service-features").innerHTML = s.features.map(f =>
        `<div class="service-feature"><span>✓</span>${f}</div>`
    ).join("");
    document.getElementById("service-panel").classList.add("open");
    document.getElementById("service-overlay").classList.add("show");
}

function closeServicePanel() {
    document.getElementById("service-panel").classList.remove("open");
    document.getElementById("service-overlay").classList.remove("show");
}

function serviceAction() {
    const title = document.getElementById("service-panel-title").textContent;
    if (title === "Online Consultation") {
        closeServicePanel();
        openConsultation();
    } else {
        showToast(title + " selected");
        closeServicePanel();
    }
}

let consultationState = { doctor: null, time: null };

function openConsultation() {
    consultationState = { doctor: null, time: null };
    document.getElementById("consult-overlay").classList.add("show");
    document.getElementById("consult-modal").classList.add("open");
    document.getElementById("consult-time-step").classList.add("hidden");
    renderConsultationDoctors();
}

function closeConsultation() {
    document.getElementById("consult-overlay").classList.remove("show");
    document.getElementById("consult-modal").classList.remove("open");
}

function renderConsultationDoctors() {
    const box = document.getElementById("doctor-consult-list");
    box.innerHTML = consultationDoctors.map((doctor, index) => `
        <div class="consult-doctor" onclick="selectConsultDoctor(${index})">
            <div class="consult-doctor-avatar">${doctor.avatar}</div>
            <div class="consult-doctor-info">
                <h3>${doctor.name}</h3>
                <p><span class="available-dot"></span>${doctor.specialty} • Available today</p>
                <span class="fee">₹${doctor.fee} / hour</span>
            </div>
        </div>
    `).join("");
}

function selectConsultDoctor(index) {
    consultationState = { doctor: consultationDoctors[index], time: null };
    document.querySelectorAll(".consult-doctor").forEach((card, i) =>
        card.classList.toggle("selected", i === index)
    );
    document.getElementById("consult-time-step").classList.remove("hidden");
    document.getElementById("selected-consult-doctor").innerHTML =
        `<strong>${consultationState.doctor.name}</strong> • ${consultationState.doctor.specialty} • ₹${consultationState.doctor.fee} / hour`;
    document.getElementById("consult-fee").textContent = "₹" + consultationState.doctor.fee;
    document.getElementById("confirm-consult").disabled = true;
    document.getElementById("consult-selected-summary").textContent = "Choose a time";
    renderConsultationHours();
}

function renderConsultationHours() {
    const doctor = consultationState.doctor;
    const box = document.getElementById("hour-grid");
    box.innerHTML = "";
    consultationHours.forEach(time => {
        const button = document.createElement("button");
        button.className = "hour-slot";
        button.textContent = time;
        if (doctor.busy && doctor.busy.includes(time)) {
            button.classList.add("unavailable");
            button.disabled = true;
            button.textContent = time + " • Full";
        } else {
            button.onclick = () => selectConsultationHour(time, button);
        }
        box.appendChild(button);
    });
}

function selectConsultationHour(time, button) {
    document.querySelectorAll(".hour-slot").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    consultationState.time = time;
    document.getElementById("consult-selected-summary").textContent = `Today • ${time}`;
    document.getElementById("confirm-consult").disabled = false;
}

function confirmConsultation() {
    if (!consultationState.doctor || !consultationState.time) return;
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = now.toLocaleDateString("en-IN", { month: "short" }).toUpperCase();
    const id = "consult-" + Date.now();
    const card = document.createElement("div");
    card.className = "appointment-card";
    card.dataset.appointmentId = id;
    card.innerHTML = `
        <div class="appointment-date"><strong>${day}</strong><span>${month}</span></div>
        <div class="appointment-info">
            <h3>${consultationState.doctor.name}</h3>
            <p>🩺 ${consultationState.doctor.specialty}</p>
            <small>${consultationState.time} • Online Consultation • ₹${consultationState.doctor.fee}</small>
        </div>
        <span class="appointment-status">Upcoming</span>
        <button class="cancel-appointment" onclick="cancelAppointment('${id}')">Cancel</button>
    `;
    document.getElementById("appointment-list").appendChild(card);
    document.getElementById("no-appointments").classList.remove("show");
    updateAppointmentCount();
    closeConsultation();
    showToast(`Consultation booked with ${consultationState.doctor.name} at ${consultationState.time}`);
    setTimeout(() => openPage("appointments"), 400);
}


function cancelAppointment(id) {
    const appointment = document.querySelector(`[data-appointment-id="${id}"]`);
    if (!appointment) return;
    const doctor = appointment.querySelector(".appointment-info h3").textContent.trim();
    if (!confirm("Are you sure you want to cancel your appointment with " + doctor + "?")) return;
    appointment.style.opacity = "0";
    appointment.style.transform = "translateX(30px)";
    appointment.style.transition = ".3s";
    setTimeout(() => {
        appointment.remove();
        checkAppointments();
        updateAppointmentCount();
        showToast("Appointment cancelled successfully");
    }, 300);
}

function checkAppointments() {
    const count = document.querySelectorAll(".appointment-card").length;
    document.getElementById("no-appointments").classList.toggle("show", count === 0);
}

function updateAppointmentCount() {
    const count = document.querySelectorAll(".appointment-card").length;
    document.getElementById("appointment-count").textContent = count + " Upcoming";
}


window.addEventListener("DOMContentLoaded", () => {
    const page = location.hash.replace("#", "");
    openPageWithoutHistory(page && document.getElementById("page-" + page) ? page : "dashboard");
    renderDoctors();
    updateCart();
    updateOrderCount();
    checkAppointments();
    updateAppointmentCount();
});