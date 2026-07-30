const time = document.querySelector(".time");

function updateClock() {
    const today = new Date();

    const hour = String(today.getHours()).padStart(2, "0");
    const minute = String(today.getMinutes()).padStart(2, "0");
    const seconds = String(today.getSeconds()).padStart(2, "0");
    const milliseconds = String(today.getMilliseconds()).padStart(3, "0");

    time.innerHTML = `${hour}:${minute}:${seconds}.${milliseconds}`;
}

setInterval(updateClock, 1);