// Portfolio JavaScript utilities

export function getCurrentYear() {
  return new Date().getFullYear();
}

export function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
