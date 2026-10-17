// js/data/doctors.js
// ============================================================
// OBJECTS LESSON
// Object Literal   → quick, one-off object definition
// ES6 Class        → blueprint for creating multiple similar objects
// ============================================================


// --- Object Literal: single, one-off object ---
// Used for the clinic's chief veterinarian profile
// No need for a class since there's only one chief

const chiefVet = {
    id: "doc-0",
    name: "Dr. Maria Santos",
    role: "Chief Veterinarian · General Practice",
    experience: "15 years",
    specialty: "General Veterinary Medicine",
    available: ["Monday", "Wednesday", "Friday"],
    bio: "Dr. Santos founded Furever Friends with a mission to provide affordable, compassionate emergency care for every pet in Cebu.",
    image: "assets/images/dr-santos.jpg",
};


// --- ES6 Class: blueprint for the rest of the doctors ---
// Reusable structure — each doctor shares the same shape

class Doctor {
    constructor(id, name, role, experience, specialty, available, bio, image) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.experience = experience;
        this.specialty = specialty;
        this.available = available;   // array of days
        this.bio = bio;
        this.image = image;
    }

    // method: returns a formatted availability string
    getAvailability() {
        return this.available.join(", ");
    }

    // method: returns true if doctor is available on a given day
    isAvailableOn(day) {
        return this.available.includes(day);
    }
}


// --- Instantiate Doctor objects from the class ---

const drReyes = new Doctor(
    "doc-1",
    "Dr. Rafael Reyes",
    "Veterinary Surgeon",
    "10 years",
    "Surgery & Orthopedics",
    ["Tuesday", "Thursday", "Saturday"],
    "Dr. Reyes specializes in soft tissue and orthopedic surgery, with over 10 years of surgical experience across Cebu's top animal hospitals.",
    "assets/images/dr-reyes.jpg"
);

const drLim = new Doctor(
    "doc-2",
    "Dr. Ana Lim",
    "Emergency Specialist",
    "8 years",
    "Emergency & Critical Care",
    ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "Dr. Lim leads our 24/7 emergency response team, ensuring critical cases receive immediate, life-saving attention at any hour.",
    "assets/images/dr-lim.jpg"
);

const drMendoza = new Doctor(
    "doc-3",
    "Dr. Carlo Mendoza",
    "Laboratory & Diagnostics",
    "6 years",
    "Clinical Pathology & Lab Diagnostics",
    ["Wednesday", "Friday", "Saturday"],
    "Dr. Mendoza oversees all laboratory and diagnostic services, providing accurate results that guide treatment decisions for complex cases.",
    "assets/images/dr-mendoza.jpg"
);


// --- Master list: combines chief (object literal) + class instances ---
// This is what the rest of the app imports and renders

const ALL_DOCTORS = [chiefVet, drReyes, drLim, drMendoza];