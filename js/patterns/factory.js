// js/patterns/factory.js
// ============================================================
// FACTORY PATTERN LESSON
// Factory Function with switch → creates different appointment
//                                type objects based on input
// Class-Based Factory         → creates doctor cards by specialty
// ============================================================


// ============================================================
// FACTORY FUNCTION WITH SWITCH
// Creates different appointment type objects based on type string
// Each type has different priority, label, and wait time
// ============================================================

function createAppointmentType(type) {
    switch (type) {
        case "emergency":
            return {
                type:        "emergency",
                label:       "Emergency",
                priority:    1,
                waitTime:    "Immediate",
                color:       "#ef4444",
                badge:       "🚨 Emergency",
                description: "Life-threatening cases requiring immediate attention.",
            };

        case "regular":
            return {
                type:        "regular",
                label:       "Regular",
                priority:    2,
                waitTime:    "30–60 mins",
                color:       "#2d7a4f",
                badge:       "📋 Regular",
                description: "Routine visits, check-ups, and non-urgent consultations.",
            };

        case "followup":
            return {
                type:        "followup",
                label:       "Follow-Up",
                priority:    3,
                waitTime:    "15–30 mins",
                color:       "#f59e0b",
                badge:       "🔁 Follow-Up",
                description: "Post-treatment check-ins and progress evaluations.",
            };

        default:
            return {
                type:        "walkin",
                label:       "Walk-In",
                priority:    4,
                waitTime:    "Depends on queue",
                color:       "#9ca3af",
                badge:       "🚶 Walk-In",
                description: "No prior booking. Served based on availability.",
            };
    }
}


// ============================================================
// CLASS-BASED FACTORY
// DoctorCardFactory — creates doctor card HTML
// based on the doctor's specialty type
// ============================================================

class DoctorCardFactory {

    // Static method: determines card style based on specialty
    static getSpecialtyStyle(specialty) {
        const styles = {
            "General Veterinary Medicine": {
                accent: "#2d7a4f",
                badge:  "🩺 General",
            },
            "Surgery & Orthopedics": {
                accent: "#ef4444",
                badge:  "🔬 Surgeon",
            },
            "Emergency & Critical Care": {
                accent: "#f59e0b",
                badge:  "🚨 Emergency",
            },
            "Clinical Pathology & Lab Diagnostics": {
                accent: "#6366f1",
                badge:  "🧪 Diagnostics",
            },
        };

        // Returns matched style or a default if specialty not found
        return styles[specialty] || {
            accent: "#9ca3af",
            badge:  "👨‍⚕️ Veterinarian",
        };
    }

    // Static method: builds and returns a doctor card DOM element
    static create(doc, query = "") {
        const style   = DoctorCardFactory.getSpecialtyStyle(doc.specialty);
        const availStr = typeof doc.getAvailability === "function"
            ? doc.getAvailability()
            : doc.available.join(", ");

        const card = document.createElement("div");
        card.className = "card animate-fade-in-up flex flex-col";

        card.innerHTML = `
            <!-- Image -->
            <div class="service-card-img-wrapper">
                <img
                    src="${doc.image}"
                    alt="${doc.name}"
                    class="service-card-img"
                    onerror="this.parentElement.innerHTML='<div class=\'service-card-img-placeholder\'>🐾</div>'"
                />
                <!-- Specialty badge overlaid on image -->
                <div style="
                    position:absolute; bottom:0.5rem; left:0.5rem;
                    background:${style.accent};
                    color:#fff;
                    font-size:0.65rem;
                    font-weight:700;
                    padding:0.2rem 0.6rem;
                    border-radius:999px;
                    letter-spacing:0.03em;
                ">${style.badge}</div>
            </div>

            <!-- Content -->
            <div class="p-4 flex flex-col" style="flex:1;">
                <p class="text-xs font-bold mb-1"
                   style="color:var(--clr-amber-dark);">
                   ${highlightMatch(doc.role, query)}
                </p>
                <h3 class="font-bold mb-2"
                    style="font-family:'Poppins',sans-serif; font-size:0.95rem;">
                    ${highlightMatch(doc.name, query)}
                </h3>
                <p class="text-xs mb-3"
                   style="color:var(--clr-text-mid); flex:1;">
                   ${doc.bio}
                </p>

                <!-- Bottom row -->
                <div class="flex items-center justify-between mt-auto pt-3"
                     style="border-top:1px solid #f3f4f6;">
                    <span class="availability-tag">${doc.experience}</span>
                    <span class="text-xs flex items-center gap-1"
                          style="color:var(--clr-text-light);">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                             viewBox="0 0 24 24" stroke-width="1.5"
                             stroke="currentColor" width="14" height="14">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                  d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        ${availStr}
                    </span>
                </div>
            </div>
        `;

        // Fix: image wrapper needs relative positioning for badge overlay
        const imgWrapper = card.querySelector(".service-card-img-wrapper");
        if (imgWrapper) imgWrapper.style.position = "relative";

        return card;
    }
}


// ============================================================
// APPOINTMENT TYPE LIST
// All available types — used to populate the type selector
// in the appointment form
// ============================================================

const APPOINTMENT_TYPES = ["emergency", "regular", "followup", "walkin"]
    .map(type => createAppointmentType(type));