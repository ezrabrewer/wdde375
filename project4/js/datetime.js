const dateTimeElement = document.getElementById("datetime");

if (dateTimeElement) {
    const updateDateTime = () => {
        const now = new Date();
        dateTimeElement.dateTime = now.toISOString();
        dateTimeElement.textContent = now.toLocaleString();
    };

    updateDateTime();
    window.setInterval(updateDateTime, 1000);
}
