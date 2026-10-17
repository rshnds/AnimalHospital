// js/features/search.js
// ============================================================
// FUNCTIONS LESSON (continued)
// Function Declaration  → core search logic
// Arrow Function        → filters, sorters, and display helpers
// ============================================================


// ============================================================
// FUNCTION DECLARATIONS
// Core search and filter operations — named, hoisted, reusable
// ============================================================

// Main search function — filters ALL_DOCTORS by name, role, or specialty
// Called every time the user types in the search box
function searchDoctors(query) {
    lastSearchQuery = query; // updates let variable from config.js

    if (!query.trim()) {
        return ALL_DOCTORS; // empty query returns everyone
    }

    const normalized = query.toLowerCase().trim();

    return ALL_DOCTORS.filter((doctor) => {
        return (
            doctor.name.toLowerCase().includes(normalized) ||
            doctor.role.toLowerCase().includes(normalized) ||
            doctor.specialty.toLowerCase().includes(normalized)
        );
    });
}


// Filters services by category
// Called when the user clicks Dogs / Cats / All / category buttons
function filterServices(category) {
    if (!category || category === "All") {
        return SERVICES;
    }

    return SERVICES.filter((service) =>
        service.available.includes(category)
    );
}


// Filters services by pet type (Dogs or Cats)
// Used for the hero section quick-filter buttons
function filterServicesByPet(pet) {
    if (pet === "All") return SERVICES;

    return SERVICES.filter((service) =>
        service.available.includes(pet)
    );
}


// Finds doctors available on a specific day
// Called from the appointment form when user picks a date
function getDoctorsAvailableOn(day) {
    return ALL_DOCTORS.filter((doctor) => {
        // chiefVet is an object literal — use hasOwnProperty check
        // Doctor class instances — use the isAvailableOn() method
        if (typeof doctor.isAvailableOn === "function") {
            return doctor.isAvailableOn(day);
        }
        return doctor.available.includes(day);
    });
}


// Returns a doctor object by ID
// Used when rendering the appointment confirmation
function getDoctorById(id) {
    return ALL_DOCTORS.find((doctor) => doctor.id === id) || null;
}


// ============================================================
// ARROW FUNCTIONS
// Sorting, ranking, and display helper utilities
// ============================================================

// Sorts doctors alphabetically by name (A → Z)
const sortDoctorsAlpha = (doctors) => {
    return [...doctors].sort((a, b) => a.name.localeCompare(b.name));
};


// Sorts doctors by years of experience (most experienced first)
const sortDoctorsByExperience = (doctors) => {
    return [...doctors].sort((a, b) => {
        const yearsA = parseInt(a.experience);
        const yearsB = parseInt(b.experience);
        return yearsB - yearsA;
    });
};


// Sorts services alphabetically by name
const sortServicesAlpha = (services) => {
    return [...services].sort((a, b) => a.name.localeCompare(b.name));
};


// Returns a display-friendly string for search result count
// e.g. "Showing 3 of 4 doctors"
const getSearchResultLabel = (results, total, type = "doctor") => {
    if (results.length === total) return `Showing all ${total} ${type}s`;
    return `Showing ${results.length} of ${total} ${type}s`;
};


// Highlights the matched query in a doctor's name for display
// Wraps matched text in a <mark> tag
const highlightMatch = (text, query) => {
    if (!query.trim()) return text;

    const regex = new RegExp(`(${query.trim()})`, "gi");
    return text.replace(regex, "<mark class='bg-amber-200 rounded px-0.5'>$1</mark>");
};


// Checks if the search returned no results
// Used to toggle the empty state UI
const hasNoResults = (results) => results.length === 0;


// Debounce — delays search execution until user stops typing
// Prevents firing searchDoctors() on every single keystroke
const debounce = (fn, delay = 300) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
};

// Ready-to-use debounced version of searchDoctors
const debouncedSearch = debounce(searchDoctors);