const printBtn = document.querySelector(".print-btn");
printBtn.addEventListener("click", function () { window.print(); });


const copyBtn = document.querySelector(".copy-btn");
const password = document.querySelector(".wifi-password");
copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(password.textContent).then(function () {
        copyBtn.textContent = "COPIED";
        setTimeout(function () {
            copyBtn.textContent = "COPY";
        }, 1500);
    });
});


const calendarBtn = document.querySelector(".calendar-btn");
calendarBtn.addEventListener("click", function () {
    const url =
        "https://calendar.google.com/calendar/render?action=TEMPLATE" +
        "&hl=en" +
        "&text=Stay at Maison Soleil" +
        "&dates=20260425T150000/20260429T110000" +
        "&location=12 Rue des Oliviers, Cassis" +
        "&details=Room La Garrigue";
    window.open(encodeURI(url), "_blank");
});

const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("open");
});