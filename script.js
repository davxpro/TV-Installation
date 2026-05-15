const header = document.querySelector(".site-header");
const checkItems = [...document.querySelectorAll(".check-item")];
const progressBar = document.querySelector(".progress-bar");

const updateHeader = () => {
  const scrolled = window.scrollY > 28;
  header.style.background = scrolled
    ? "rgba(17, 26, 46, 0.92)"
    : "rgba(17, 26, 46, 0.74)";
};

const updateProgress = () => {
  const completed = checkItems.filter((item) =>
    item.classList.contains("is-done"),
  ).length;
  const percent = checkItems.length ? (completed / checkItems.length) * 100 : 0;
  progressBar.style.width = `${percent}%`;
};

checkItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("is-done");
    updateProgress();
  });
});

updateHeader();
updateProgress();
window.addEventListener("scroll", updateHeader, { passive: true });
