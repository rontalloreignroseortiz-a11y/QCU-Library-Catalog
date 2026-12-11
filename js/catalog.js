/* ===== CATALOG + SEARCH =====
   Used by catalog.html and search.html.
   - Reads the search text from the URL (?q=...) so the homepage search works.
   - Filters live as the user types, and by category.                       */
(function () {
  const grid      = document.getElementById("book-grid");
  const input     = document.getElementById("catalog-search");
  const category  = document.getElementById("category-filter");
  const status    = document.getElementById("result-count");
  const emptyMsg  = document.getElementById("no-results");
  if (!grid) return;

  const books = window.BOOKS;

  // Fill the category dropdown from the data
  [...new Set(books.map(b => b.category))].sort().forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    category.appendChild(opt);
  });

  // Every word typed must appear somewhere in title/author/category/ISBN
  function matches(book, query) {
    const haystack = [book.title, book.author, book.category, book.isbn, book.year]
      .join(" ").toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean)
      .every(word => haystack.includes(word));
  }

  function makeCard(book) {
    const card = document.createElement("article");
    card.className = "card book-card";

    const cover = document.createElement("div");
    cover.className = "card-image book-cover";
    cover.textContent = book.title.charAt(0);

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = "by " + book.author;

    const meta = document.createElement("p");
    meta.className = "book-meta";
    meta.textContent = book.category + " · " + book.year;

    const badge = document.createElement("span");
    badge.className = "badge " + (book.available ? "badge-ok" : "badge-out");
    badge.textContent = book.available ? "Available" : "Borrowed";

    card.append(cover, title, author, meta, badge);
    return card;
  }

  function render() {
    const q = input.value.trim();
    const cat = category.value;
    const results = books.filter(b =>
      (!q || matches(b, q)) && (!cat || b.category === cat));

    grid.replaceChildren(...results.map(makeCard));
    emptyMsg.hidden = results.length > 0;

    status.textContent = q
      ? results.length + (results.length === 1 ? " result" : " results") + ' for "' + q + '"'
      : results.length + (results.length === 1 ? " book" : " books");
  }

  // Pre-fill from the homepage search (search.html?q=python)
  input.value = new URLSearchParams(window.location.search).get("q") || "";

  input.addEventListener("input", render);
  category.addEventListener("change", render);
  document.getElementById("catalog-form").addEventListener("submit", e => {
    e.preventDefault();      // filtering is live, so no page reload needed
    render();
  });

  render();
})();
