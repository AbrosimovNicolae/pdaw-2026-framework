
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const car = document.getElementById("car").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;

    if (!name || !phone || !car || !service || !date) {
        document.getElementById("message").textContent =
            "Completează toate câmpurile!";
        return;
    }

    document.getElementById("message").textContent =
        "Mulțumim, " + name + "! Programarea a fost înregistrată demonstrativ.";

    form.reset();
});
