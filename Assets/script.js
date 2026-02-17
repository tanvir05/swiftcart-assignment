// Mobile menu Hamburger
      const hamburger = document.getElementById("hamburger");
      const mobileMenu = document.getElementById("mobileMenu");

      hamburger.addEventListener("click", () => {
        const expanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.setAttribute("aria-expanded", String(!expanded));

        mobileMenu.classList.toggle("open");
        mobileMenu.setAttribute("aria-hidden", String(expanded));
      });

      // Close menu on link click (mobile)
      mobileMenu.addEventListener("click", (e) => {
        if (e.target.classList.contains("mobile-link")) {
          mobileMenu.classList.remove("open");
          hamburger.setAttribute("aria-expanded", "false");
          mobileMenu.setAttribute("aria-hidden", "true");
        }
      });

      // Fetch first 3 products
      const grid = document.getElementById("productsGrid");

      function starRow(rate = 4.5, count = 100) {
        return `
          <div class="rating">
            <span class="star">★</span>
            <span class="rate">${Number(rate).toFixed(1)}</span>
            <span class="count">(${count})</span>
          </div>
        `;
      }

      function productCard(p) {
        const categoryLabel =
          p.category === "men's clothing"
            ? "Men's Clothing"
            : p.category === "women's clothing"
            ? "Women's Clothing"
            : p.category === "jewelery"
            ? "Jewellery"
            : "Electronics";

        return `
          <article class="product-card">
            <div class="product-img">
              <img src="${p.image}" alt="${p.title.replaceAll('"', "&quot;")}" loading="lazy" />
            </div>

            <div class="product-body">
              <div class="product-meta">
                <span class="pill">${categoryLabel}</span>
                ${starRow(p.rating?.rate, p.rating?.count)}
              </div>

              <h3 class="product-title" title="${p.title.replaceAll('"', "&quot;")}">${p.title}</h3>
              <div class="product-price">$${Number(p.price).toFixed(2)}</div>

              <div class="product-actions">
                <button class="btn ghost" type="button">Details</button>
                <button class="btn primary" type="button">
                  <span class="btn-cart">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2Zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2ZM6.2 6h15.1c.6 0 1.1.3 1.3.8.2.5.2 1.1-.1 1.6l-2.9 5.2c-.3.6-.9 1-1.6 1H9.1l-.5 1.1c-.2.4.1.8.5.8H20v2H9.1c-1.6 0-2.7-1.7-2-3.2l.9-1.8L4.6 4H2V2h3.6c.4 0 .8.2.9.6L6.2 6Z"
                      />
                    </svg>
                  </span>
                  Add
                </button>
              </div>
            </div>
          </article>
        `;
      }

      async function loadTrending() {
        try {
          const res = await fetch("https://fakestoreapi.com/products");
          const data = await res.json();
          const firstThree = data.slice(0, 3);

          grid.innerHTML = firstThree.map(productCard).join("");
        } catch (err) {
          grid.innerHTML = `
            <div class="error-box">
              <h3>Unable to load products</h3>
              <p>Please check your connection and try again.</p>
            </div>
          `;
        }
      }

      loadTrending();