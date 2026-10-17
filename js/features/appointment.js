// js/features/appointment.js
// ============================================================
// FUNCTIONS LESSON
// Function Declaration  → classic, hoisted, named function
// Arrow Function        → modern, concise, ES6 syntax
// ============================================================


// --- Appointments store ---
// Declared with let (from config.js lesson) because it mutates

let appointments = [];


// ============================================================
// FUNCTION DECLARATIONS
// Hoisted — can be called before they appear in the file
// Best for core, named operations that are easy to find
// ============================================================

// Validates the appointment form fields before submission
function validateAppointment(name, petName, service, date, doctor) {
    const errors = [];

    if (!name.trim()) errors.push("Owner name is required.");
    if (!petName.trim()) errors.push("Pet name is required.");
    if (!service) errors.push("Please select a service.");
    if (!date) errors.push("Please select a preferred date.");
    if (!doctor) errors.push("Please select a doctor.");

    // date must not be in the past
    const selected = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selected < today) errors.push("Appointment date cannot be in the past.");

    return errors; // empty array = valid
}


// Creates and stores a new appointment object, then returns it
function bookAppointment(name, petName, service, date, doctor) {
    const errors = validateAppointment(name, petName, service, date, doctor);

    if (errors.length > 0) {
        return { success: false, errors };
    }

    // Build the appointment record
    const appointment = {
        id: `APT-${Date.now()}`,
        ownerName: name,
        petName: petName,
        service: service,
        date: date,
        doctor: doctor,
        bookedAt: new Date().toLocaleString("en-PH"),
        status: "Confirmed",
    };

    appointments.push(appointment);
    appointmentCount++; // from config.js

    return { success: true, appointment };
}


// Retrieves all appointments currently stored in the session
function getAllAppointments() {
    return appointments;
}


// Finds a single appointment by its generated ID
function findAppointmentById(id) {
    return appointments.find((apt) => apt.id === id) || null;
}


// Cancels an appointment by ID — updates its status instead of deleting
function cancelAppointment(id) {
    const apt = findAppointmentById(id);

    if (!apt) return { success: false, message: "Appointment not found." };

    apt.status = "Cancelled";
    return { success: true, message: `Appointment ${id} has been cancelled.` };
}


// ============================================================
// ARROW FUNCTIONS
// Not hoisted — defined as const, modern and concise
// Best for callbacks, transformations, and utility helpers
// ============================================================

// Formats a date string into a readable PH format
// e.g. "2025-12-25" → "December 25, 2025"
const formatDate = (dateStr) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-PH", options);
};


// Returns only confirmed (non-cancelled) appointments
const getActiveAppointments = () => {
    return appointments.filter((apt) => apt.status === "Confirmed");
};


// Returns appointments that match a given doctor name
const getAppointmentsByDoctor = (doctorName) => {
    return appointments.filter((apt) => apt.doctor === doctorName);
};


// Returns appointments that match a given service name
const getAppointmentsByService = (serviceName) => {
    return appointments.filter((apt) => apt.service === serviceName);
};


// Generates a confirmation message string after a successful booking
const generateConfirmationMessage = (appointment) => {
    return `
        Appointment Confirmed!
        
        Reference No : ${appointment.id}
        Owner        : ${appointment.ownerName}
        Pet          : ${appointment.petName}
        Service      : ${appointment.service}
        Doctor       : ${appointment.doctor}
        Date         : ${formatDate(appointment.date)}
        Booked At    : ${appointment.bookedAt}
        Status       : ${appointment.status}
    `.trim();
};