// js/patterns/factory.js
// ============================================================
// FACTORY PATTERN LESSON
// Factory Function with switch → creates different appointment
//                                type objects based on input
// Class-Based Factory         → creates doctor cards by specialty
// ============================================================

// ============================================================
// SVG ICON HELPERS
// ============================================================
const ICONS = {
    exclamationTriangle: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>`,
    clipboardList: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" /></svg>`,
    arrowPath: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>`,
    user: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
    heart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>`,
    scissors: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="m7.848 8.25 1.536.887M7.848 8.25a3 3 0 1 1-5.196-3 3 3 0 0 1 5.196 3Zm1.536.887a2.165 2.165 0 0 1 1.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 1 1-5.196 3 3 3 0 0 1 5.196-3Zm1.536-.887a2.165 2.165 0 0 0 1.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863 2.077-1.199m0-3.328a4.323 4.323 0 0 1 2.068-1.379l5.325-1.628a4.5 4.5 0 0 1 2.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.33 4.33 0 0 0 10.607 12m3.736 0 7.794 4.5-.802.215a4.5 4.5 0 0 1-2.48-.043l-5.326-1.629a4.324 4.324 0 0 1-2.068-1.379M14.343 12l-2.882 1.664" /></svg>`,
    // Shield with an exclamation mark — replaces the old lightning bolt
    // (the bolt looked odd at small sizes); reads clearly as "emergency"
    shieldExclamation: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Zm0 13.036h.008v.008H12v-.008Z" /></svg>`,
    beaker: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 1-6.23-.307L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21a48.25 48.25 0 0 1-8.135-.687c-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>`,
    userCircle: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="12" height="12"><path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`,
};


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
                badge:       `${ICONS.exclamationTriangle} Emergency`,
                description: "Life-threatening cases requiring immediate attention.",
            };

        case "regular":
            return {
                type:        "regular",
                label:       "Regular",
                priority:    2,
                waitTime:    "30–60 mins",
                color:       "#2d7a4f",
                badge:       `${ICONS.clipboardList} Regular`,
                description: "Routine visits, check-ups, and non-urgent consultations.",
            };

        case "followup":
            return {
                type:        "followup",
                label:       "Follow-Up",
                priority:    3,
                waitTime:    "15–30 mins",
                color:       "#f59e0b",
                badge:       `${ICONS.arrowPath} Follow-Up`,
                description: "Post-treatment check-ins and progress evaluations.",
            };

        default:
            return {
                type:        "walkin",
                label:       "Walk-In",
                priority:    4,
                waitTime:    "Depends on queue",
                color:       "#9ca3af",
                badge:       `${ICONS.user} Walk-In`,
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
                badge:  `${ICONS.heart} General`,
            },
            "Surgery & Orthopedics": {
                accent: "#ef4444",
                badge:  `${ICONS.scissors} Surgeon`,
            },
            "Emergency & Critical Care": {
                accent: "#f59e0b",
                badge:  `${ICONS.shieldExclamation} Emergency`,
            },
            "Clinical Pathology & Lab Diagnostics": {
                accent: "#6366f1",
                badge:  `${ICONS.beaker} Diagnostics`,
            },
        };

        return styles[specialty] || {
            accent: "#9ca3af",
            badge:  `${ICONS.userCircle} Veterinarian`,
        };
    }

    static create(doc, query = "") {
        const style    = DoctorCardFactory.getSpecialtyStyle(doc.specialty);
        const availStr = typeof doc.getAvailability === "function"
            ? doc.getAvailability()
            : doc.available.join(", ");

        const card = document.createElement("div");
        card.className = "card animate-fade-in-up flex flex-col";

        card.innerHTML = `
            <div class="service-card-img-wrapper" style="position:relative;">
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
                    display:inline-flex;
                    align-items:center;
                    gap:0.3rem;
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
                <!-- Bottom row: gap keeps the badge and schedule apart -->
                <div class="flex items-center justify-between gap-3 mt-auto pt-3"
                    style="border-top:1px solid #f3f4f6;">
                    <!-- nowrap + flex-shrink:0 keeps "8 years" on one line as a clean pill -->
                    <span class="availability-tag"
                        style="white-space:nowrap; flex-shrink:0;">${doc.experience}</span>
                    <span class="text-xs flex items-center gap-1"
                        style="color:var(--clr-text-light); min-width:0;">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" width="14" height="14"
                            style="flex-shrink:0;">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        ${availStr}
                    </span>
                </div>
            </div>
        `;

        return card;
    }
}


// ============================================================
// APPOINTMENT TYPES LIST
// ============================================================

const APPOINTMENT_TYPES = ["emergency", "regular", "followup", "walkin"]
    .map(type => createAppointmentType(type));