// js/data/services.js
// ============================================================
// ARRAYS LESSON
// Array Literal  [] → most common, clean syntax
// new Array()       → constructor syntax, same result
// ============================================================


// --- Array Literal: main services list ---
// The standard way to define an array — clean and readable

const SERVICES = [
    {
        id: "svc-1",
        name: "Vaccinations",
        category: "Preventive",
        description: "Core and non-core vaccines for dogs and cats, following WSAVA guidelines to keep your pet protected year-round.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/vaccination.png",  // ← .png not .jpg
        available: ["Dogs", "Cats"],
        duration: "30 mins",
    },
    {
        id: "svc-2",
        name: "Surgery",
        category: "Surgical",
        description: "General and specialized surgical procedures performed by our board-trained surgeon in a fully equipped operating suite.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/surgery.jpg",
        available: ["Dogs", "Cats"],
        duration: "1-3 hours",
    },
    {
        id: "svc-3",
        name: "Cesarian Section",
        category: "Surgical",
        description: "Emergency and planned C-sections to ensure the safe delivery of puppies and kittens when natural birth is not possible.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/cesarian.jpg",
        available: ["Dogs", "Cats"],
        duration: "1-2 hours",
    },
    {
        id: "svc-4",
        name: "Consultation",
        category: "General",
        description: "One-on-one consultations with our veterinarians for routine check-ups, health concerns, and treatment planning.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/consultation.jpg",
        available: ["Dogs", "Cats"],
        duration: "30-45 mins",
    },
    {
        id: "svc-5",
        name: "Spay and Neuter",
        category: "Surgical",
        description: "Safe and affordable spay and neuter procedures to support responsible pet ownership and population control in Cebu.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/spayneuter.jpg",
        available: ["Dogs", "Cats"],
        duration: "1-2 hours",
    },
    {
        id: "svc-6",
        name: "Laboratory Tests",
        category: "Diagnostics",
        description: "Complete blood count, urinalysis, fecal exams, and other diagnostic tests processed in our in-house laboratory.",
        icon: `<!-- your heroicon svg here -->`,
        image: "assets/images/labtest.jpg",
        available: ["Dogs", "Cats"],
        duration: "45 mins - 1 hour",
    },
];


// --- new Array(): secondary list built with the constructor syntax ---
// Demonstrates the alternative way to create an array in JavaScript
// Used here for the pet categories the hospital accepts

const PET_CATEGORIES = new Array("All", "Dogs", "Cats");


// --- new Array(): emergency service tags ---
// Another constructor example — short list of tags
// shown on the hero section as quick highlights

const EMERGENCY_TAGS = new Array(
    "24/7 Emergency Care",
    "Walk-ins Welcome",
    "Experienced Vets",
    "In-House Laboratory"
);


// --- Derived arrays using array methods ---
// These are computed from SERVICES — good to mention in your demo
// that arrays have built-in methods like filter(), map(), find()

// unique categories extracted from SERVICES
const SERVICE_CATEGORIES = [
    "All",
    ...new Set(SERVICES.map((service) => service.category)),
];

// services that are surgical (for a quick filter demo)
const SURGICAL_SERVICES = SERVICES.filter(
    (service) => service.category === "Surgical"
);