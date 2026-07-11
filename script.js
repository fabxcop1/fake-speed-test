const speedNumber = document.getElementById("speedNumber");
const speedRow = document.getElementById("speedRow");
const refreshBtn = document.getElementById("refreshBtn");

function runTest() {
    refreshBtn.classList.add("spinning");
    refreshBtn.style.pointerEvents = "none";

    speedRow.classList.add("measuring");
    speedNumber.textContent = "0";

    const waitTime = 1800;

    setTimeout(() => {
        refreshBtn.classList.remove("spinning");
        refreshBtn.style.pointerEvents = "auto";

        const target = Math.random() * (400 - 250) + 250;
        const duration = 22200;
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);

            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            speedNumber.textContent = current.toFixed(1);

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                speedRow.classList.remove("measuring");
            }
        }

        requestAnimationFrame(tick);
    }, waitTime);
}

refreshBtn.addEventListener("click", runTest);

window.addEventListener("load", runTest);

document.getElementById("infoBtn").addEventListener("click", () => {
    alert("More info would appear here in a full implementation.");
});