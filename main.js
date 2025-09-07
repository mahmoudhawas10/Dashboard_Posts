//loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const main = document.getElementById("mainContent");
  if (loader && main) {
    setTimeout(() => {
      loader.style.display = "none";
      main.style.display = "block";
    }, 2000); 
  }
});
// Dark Mode
const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    darkModeBtn.textContent = "☀ Light Mode";
  }

  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      darkModeBtn.textContent = "☀ Light Mode";
    } else {
      localStorage.setItem("theme", "light");
      darkModeBtn.textContent = "🌙 Dark Mode";
    }
  });
}
document.getElementById("usersCount").textContent = 10;
  document.getElementById("postsCount").textContent = 50;
  document.getElementById("favoritesCount").textContent = 3;

  // Chart.js مثال Pie Chart
  const ctx = document.getElementById('usersChart').getContext('2d');
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Favorites ⭐', 'Others'],
      datasets: [{
        data: [3, 7], // عدد المفضلة والباقي
        backgroundColor: ['#f39c12', '#3498db']
      }]
    }
  });