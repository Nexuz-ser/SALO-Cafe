(function () {
  const clockEl = document.getElementById("live-clock");
  const dateEl = document.getElementById("live-date");
  const btnIn = document.getElementById("btn-in");
  const btnOut = document.getElementById("btn-out");
  const toast = document.getElementById("toast");
  const toastDot = document.getElementById("toast-dot");
  const toastMessage = document.getElementById("toast-message");

  let toastTimer = null;

  function formatTime(now) {
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes}:${seconds} ${period}`;
  }

  function formatDate(now) {
    const weekdays = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${weekdays[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
  }

  function updateClock() {
    const now = new Date();
    clockEl.textContent = formatTime(now);
    dateEl.textContent = formatDate(now);
  }

  function showToast(label, colorClass) {
    const timestamp = formatTime(new Date());
    toastMessage.textContent = `${label} at ${timestamp}`;
    toastDot.className = `h-2.5 w-2.5 rounded-full ${colorClass}`;

    toast.classList.remove("opacity-0", "translate-y-4");
    toast.classList.add("opacity-100", "translate-y-0");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("opacity-100", "translate-y-0");
      toast.classList.add("opacity-0", "translate-y-4");
    }, 3000);
  }

  btnIn.addEventListener("click", () =>
    showToast("Clocked In", "bg-salo-orange"),
  );
  btnOut.addEventListener("click", () => showToast("Clocked Out", "bg-navy"));

  updateClock();
  setInterval(updateClock, 1000);
})();
