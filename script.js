const apiKey = "3369de706686280164edc0e09416c04f"; // your OpenWeather key

// ===== Weather Function =====
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("weatherResult").innerHTML = "❌ City not found!";
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.name}</h3>
      🌡️ ${data.main.temp}°C <br>
      ☁️ ${data.weather[0].description}
    `;
  } catch {
    document.getElementById("weatherResult").innerHTML = "⚠️ Error fetching weather!";
  }
}

// ===== Modal Functionality =====
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('modalClose');
  const okBtn = document.getElementById('modalOk');
  const cancelBtn = document.getElementById('modalCancel');
  const form = document.getElementById('contactForm');

  function showModal() {
    overlay.classList.add('show');
    modal.classList.add('show-modal');
    overlay.setAttribute('aria-hidden', 'false');
    okBtn.focus();
  }

  function hideModal() {
    overlay.classList.remove('show');
    modal.classList.remove('show-modal');
    overlay.setAttribute('aria-hidden', 'true');
  }

  closeBtn.addEventListener('click', hideModal);
  okBtn.addEventListener('click', hideModal);
  cancelBtn.addEventListener('click', () => {
    hideModal();
    form.reset();
  });
  overlay.addEventListener('click', hideModal);
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') hideModal(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showModal();
    form.reset();
  });

  // ===== Smooth Scroll for Navbar =====
  document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetID = this.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetID);
      const offset = 80; // navbar height
      const elementPosition = targetSection.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: elementPosition, behavior: "smooth" });
    });
  });
});
