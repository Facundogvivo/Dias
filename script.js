// Configuración personal
const quitDate = new Date("2025-07-19"); // Fecha de dejar de fumar
const precioCajetilla = 4600; // Precio en AR$ por cajetilla
const cigarrosPorDia = 2; // Cigarros que fumabas por día
const cigarrosPorCajetilla = 20;

const precioPorCigarro = precioCajetilla / cigarrosPorCajetilla;

function updateStats() {
  const now = new Date();
  const diffTime = now - quitDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalCigarros = diffDays * cigarrosPorDia;
  const ahorro = totalCigarros * precioPorCigarro;

  // Mostrar estadísticas
  document.getElementById("counter").textContent = diffDays;
  document.getElementById("savings").textContent = "$" + ahorro.toLocaleString();
  document.getElementById("cigarettes").textContent = totalCigarros.toLocaleString();

  // Mostrar configuración
  document.getElementById("precioCajetilla").textContent = "$" + precioCajetilla;
  document.getElementById("cigarrillosPorDia").textContent = cigarrosPorDia;
  document.getElementById("precioPorCigarro").textContent = "$" + precioPorCigarro.toFixed(0);

  document.getElementById("ultimoDia").textContent = quitDate.toLocaleDateString('es-CL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
});

  updateRewards(diffDays);
}

// Recompensas visuales
function updateRewards(days) {
  const rewards = document.querySelectorAll("#milestones li");
  rewards.forEach(item => {
    const requiredDays = parseInt(item.getAttribute("data-days"));
    if (days >= requiredDays) {
      item.classList.add("achieved");
    }
  });
}

updateStats();