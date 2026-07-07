const monthYear = document.getElementById("monthYear");
const calendar = document.getElementById("calendar");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const modal = document.getElementById("modal");
const eventInput = document.getElementById("eventInput");

const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const cancelBtn = document.getElementById("cancelBtn");

let currentDate = new Date();
let selectedKey = "";

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

let events = JSON.parse(localStorage.getItem("events")) || {};

function renderCalendar() {

    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const startDay = firstDay === 0 ? 6 : firstDay - 1;

    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLastDate = new Date(year, month, 0).getDate();

    // Previous Month
    for (let i = startDay; i > 0; i--) {

        const day = document.createElement("div");

        day.className = "day other-month";
        day.textContent = prevLastDate - i + 1;

        calendar.appendChild(day);
    }

    const today = new Date();

    // Current Month
    for (let i = 1; i <= lastDate; i++) {

        const day = document.createElement("div");

        day.className = "day";
        day.textContent = i;

        const key = `${year}-${month}-${i}`;

        // Today
        if (
            i === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            day.classList.add("today");
        }

        // Event Dot
        if (events[key]) {

            const dot = document.createElement("span");
            dot.className = "event-dot";

            day.appendChild(dot);
        }

        // Click Day
        day.addEventListener("click", () => {

            document.querySelectorAll(".day").forEach(d => {
                d.classList.remove("active-day");
            });

            day.classList.add("active-day");

            selectedKey = key;

            eventInput.value = events[key] || "";

            modal.classList.remove("hidden");

        });

        calendar.appendChild(day);
    }

    // Next Month
    const totalCells = calendar.children.length;
    const nextDays = 42 - totalCells;

    for (let i = 1; i <= nextDays; i++) {

        const day = document.createElement("div");

        day.className = "day other-month";
        day.textContent = i;

        calendar.appendChild(day);
    }
}

// Save Event
saveBtn.addEventListener("click", () => {

    const value = eventInput.value.trim();

    if (value === "") return;

    events[selectedKey] = value;

    localStorage.setItem("events", JSON.stringify(events));

    modal.classList.add("hidden");

    eventInput.value = "";

    renderCalendar();

});

// Delete Event
deleteBtn.addEventListener("click", () => {

    delete events[selectedKey];

    localStorage.setItem("events", JSON.stringify(events));

    modal.classList.add("hidden");

    eventInput.value = "";

    renderCalendar();

});

// Cancel
cancelBtn.addEventListener("click", () => {

    modal.classList.add("hidden");

    eventInput.value = "";

});

// Previous Month
prevBtn.addEventListener("click", () => {

    currentDate.setMonth(currentDate.getMonth() - 1);

    renderCalendar();

});

// Next Month
nextBtn.addEventListener("click", () => {

    currentDate.setMonth(currentDate.getMonth() + 1);

    renderCalendar();

});

// Start
renderCalendar();