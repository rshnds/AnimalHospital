// js/data/config.js
// ============================================================
// VARIABLES LESSON
// const  → values that never change (site-wide constants)
// let    → values that can change at runtime
// ============================================================

// --- const: fixed site information ---
const HOSPITAL_NAME = "Furever Friends Emergency Animal Hospital";
const ADDRESS = "1014A, ABL Circle, Corner Cabreros St, Cebu City";
const PHONE_PRIMARY = "0922-430-1775";
const PHONE_SECONDARY = "(032) 254-944";
const EMAIL = "hello@fureverfriends.com.ph";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Furever+Friends+Emergency+Animal+Hospital";

// --- const: operating hours (object, but the binding is constant) ---
const OPERATING_HOURS = {
    weekdays: "8:00 AM - 8:00 PM",
    weekends: "9:00 AM - 6:00 PM",
    emergency: "24/7",
};

// --- const: navigation links ---
const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Doctors", href: "#doctors" },
    { label: "Appointment", href: "#appointment" },
    { label: "Contact", href: "#contact" },
];

// --- let: values that change during the session ---
let currentPage = "home";           // tracks active nav section
let appointmentCount = 0;           // increments each time a booking is made
let lastSearchQuery = "";           // stores the most recent doctor search term