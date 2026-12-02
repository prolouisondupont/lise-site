// Révélation au scroll (styles/storytelling.css) : chaque [data-reveal] reçoit .is-in, une fois.

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      // Déjà dépassé (rechargement en bas de page, ancre) : on révèle aussi.
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -18% 0px', threshold: 0.2 },
);

export function revealIn(root: ParentNode) {
  root.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}
