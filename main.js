// Scroll-reveal: postupné najetí prvků při scrollování
document.addEventListener("DOMContentLoaded", function () {
  const prvky = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("viditelne");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  prvky.forEach(function (prvek) {
    observer.observe(prvek);
  });
});
