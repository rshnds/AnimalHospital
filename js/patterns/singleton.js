// js/patterns/singleton.js
// ============================================================
// SINGLETON PATTERN LESSON
// Class Singleton   → one shared HospitalConfig instance
// Module Singleton  → one shared NotificationService object
// ============================================================


// ============================================================
// CLASS SINGLETON
// HospitalConfig — one shared configuration instance
// No matter how many times you call getInstance(),
// you always get the exact same object back
// ============================================================

class HospitalConfig {

    constructor() {
        // Guard: prevent creating more than one instance
        if (HospitalConfig._instance) {
            return HospitalConfig._instance;
        }

        // Pull values from config.js (already loaded)
        this.name    = HOSPITAL_NAME;
        this.address = ADDRESS;
        this.phone   = {
            primary:   PHONE_PRIMARY,
            secondary: PHONE_SECONDARY,
        };
        this.email   = EMAIL;
        this.hours   = OPERATING_HOURS;
        this.mapsUrl = GOOGLE_MAPS_URL;

        // Lock the instance
        HospitalConfig._instance = this;
    }

    // Static method: the only way to get the instance
    static getInstance() {
        if (!HospitalConfig._instance) {
            new HospitalConfig();
        }
        return HospitalConfig._instance;
    }

    // Method: returns a formatted hours summary string
    getHoursSummary() {
        return `
            Weekdays: ${this.hours.weekdays} |
            Weekends: ${this.hours.weekends} |
            Emergency: ${this.hours.emergency}
        `.trim();
    }

    // Method: returns full contact block as plain text
    getContactInfo() {
        return `${this.name}\n${this.address}\n${this.phone.primary}`;
    }
}

// Initialize the single instance immediately
const hospitalConfig = HospitalConfig.getInstance();


// ============================================================
// PROOF: singleton always returns the same instance
// Calling getInstance() twice gives the exact same object
// ============================================================

const configA = HospitalConfig.getInstance();
const configB = HospitalConfig.getInstance();

// configA === configB → true (same reference in memory)
console.log("Same instance?", configA === configB); // true


// ============================================================
// MODULE SINGLETON
// NotificationService — one shared notification manager
// Exported as a plain object (the module pattern)
// Only one notification can be active at a time
// ============================================================

const NotificationService = (() => {

    // Private state — not accessible from outside
    let _currentNotification = null;
    let _history             = [];

    // Private helper: creates the notification DOM element
    function _createEl(message, type) {
        const el = document.createElement("div");

        const icons = {
            success: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`,
            error:   `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`,
            info:    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>`,
        };

        const styles = {
            success: { bg: "var(--clr-green-dark)", border: "rgba(255,255,255,0.15)" },
            error:   { bg: "#dc2626",               border: "rgba(255,255,255,0.15)" },
            info:    { bg: "#2563eb",               border: "rgba(255,255,255,0.15)" },
        };

        const s = styles[type] || styles.info;
        const icon = icons[type] || icons.info;

        el.style.cssText = `
            position: fixed;
            bottom: 1.5rem;
            right: 1.5rem;
            background: ${s.bg};
            color: #fff;
            padding: 0.85rem 1.25rem;
            border-radius: 0.75rem;
            border: 1px solid ${s.border};
            font-family: 'Inter', sans-serif;
            font-size: 0.85rem;
            max-width: 320px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.18);
            z-index: 9999;
            display: flex;
            align-items: flex-start;
            gap: 0.6rem;
            animation: fade-in-up 0.3s ease forwards;
        `;

        el.innerHTML = `
            <span style="flex-shrink:0; margin-top:0.1rem;">${icon}</span>
            <span>${message}</span>
        `;

        return el;
    }

    // Public API — these are the only methods the outside world can call
    return {

        // Show a notification — dismisses any existing one first
        show(message, type = "success", duration = 4000) {
            // Dismiss existing notification if any
            this.dismiss();

            const el = _createEl(message, type);
            document.body.appendChild(el);
            _currentNotification = el;

            // Log to history
            _history.push({
                message,
                type,
                shownAt: new Date().toLocaleString("en-PH"),
            });

            // Auto-dismiss after duration
            setTimeout(() => this.dismiss(), duration);
        },

        // Manually dismiss the current notification
        dismiss() {
            if (_currentNotification) {
                _currentNotification.remove();
                _currentNotification = null;
            }
        },

        // Returns notification history (read-only copy)
        getHistory() {
            return [..._history];
        },

        // Returns count of notifications shown this session
        getCount() {
            return _history.length;
        },
    };

})();


// ============================================================
// PROOF: module singleton is always the same object
// ============================================================

console.log("NotificationService ready:", NotificationService.getCount());