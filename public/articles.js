"use strict";
(() => {
  const articles = [
    {
      slug: "choosing-a-home-in-wave-city",
      category: "Company profile (English)",
      title: "Chaudhary & Jha Associates: Real Estate in Delhi NCR",
      summary: "Established in 1994, our Ghaziabad-based team serves residential and commercial property needs across Delhi NCR.",
      image: "assets/10.webp",
      alt: "Illustrative commercial buildings in the Delhi NCR region",
      readingMinutes: 6,
    },
    {
      slug: "comparing-yamuna-expressway-plots",
      category: "Company profile (Hindi)",
      title: "Company Profile in Hindi",
      summary: "Read the Chaudhary & Jha Associates company profile in Hindi.",
      image: "assets/10.webp",
      alt: "Illustrative commercial buildings in the Delhi NCR region",
      readingMinutes: 6,
    },
    {
      slug: "industrial-plot-or-ready-shed",
      category: "Industrial",
      title: "Industrial Plot or Ready Shed?",
      summary: "Compare loading access, clear height, power, fit-out cost and time to move.",
      image: "assets/hero.webp",
      alt: "Illustrative modern industrial shed with loading bay",
      readingMinutes: 15,
    },
    {
      slug: "preparing-a-noida-home-for-sale",
      category: "Seller guide",
      title: "Preparing a Noida Home for Sale",
      summary: "A seven-day plan for repairs, photographs, documents, listing details and viewings.",
      image: "assets/4.webp",
      alt: "Illustrative bright lived-in NCR home interior",
      readingMinutes: 16,
    },
  ];

  window.CJ_ARTICLES = articles;

  window.renderArticleCards = (root, limit) => {
    if (!root) return;
    const items = typeof limit === "number" ? articles.slice(0, limit) : articles;
    const fragment = document.createDocumentFragment();
    items.forEach((article) => {
      const card = document.createElement("article");
      card.className = "article-card";
      card.innerHTML = `
        <a class="article-card__link" href="/guides/${article.slug}/" aria-label="${article.title}">
          <span class="article-card__media">
            <img src="/${article.image}" alt="${article.alt}" width="1200" height="675" loading="lazy" />
          </span>
          <span class="article-card__meta"><span>${article.category}</span><span>${article.readingMinutes} min read</span></span>
          <span class="article-card__title">${article.title}</span>
          <span class="article-card__summary">${article.summary}</span>
          <span class="article-card__action">Read article <span aria-hidden="true">→</span></span>
        </a>
      `;
      fragment.append(card);
    });
    root.replaceChildren(fragment);
  };
})();
