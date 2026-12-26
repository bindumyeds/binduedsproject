export default function decorate(block) {
  const rows = [...block.children];

  block.classList.add('hero-banner');

  rows.forEach((row) => {
    row.classList.add('hero-banner-row');
  });
}