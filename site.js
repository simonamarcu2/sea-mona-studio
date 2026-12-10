(() => {
  const data = window.seaMonaData;
  const products = data.products.filter(product =>
    product.id && product.name && ["jewellery", "resin"].includes(product.category) &&
    (product.status === "available" || product.status === "commission")
  );
  const byId = new Map(products.map(product => [product.id, product]));
  const basket = document.querySelector("#basket");
  const toggle = document.querySelector(".basket-toggle");
  let selectedCategory = "all";
  let basketIds = [];
  try {
    const saved = JSON.parse(localStorage.getItem("sea-mona-basket") || "[]");
    if (Array.isArray(saved)) basketIds = [...new Set(saved)].filter(id => byId.get(id)?.status === "available");
  } catch (_) {
    basketIds = [];
  }

  function setImage(id, src, alt) {
    if (!src) return;
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    if (id === "brand-logo") {
      const logo = document.querySelector("#brand-logo");
      logo.src = src;
      logo.hidden = false;
      logo.addEventListener("load", () => { document.querySelector("#brand-fallback").hidden = true; });
      logo.addEventListener("error", () => { logo.hidden = true; });
    } else {
      document.querySelector(id).prepend(image);
    }
  }
  setImage("brand-logo", data.logo, "Sea-Mona by Simona");
  setImage("#hero-media", data.heroImage, "");
  setImage("#portrait-slot", data.portrait, "Simona, the maker behind Sea-Mona");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let video;
  function updateMotion() {
    if (video) { video.remove(); video = null; }
    if (data.heroVideo && !reducedMotion.matches) {
      video = document.createElement("video");
      video.src = data.heroVideo;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("aria-hidden", "true");
      document.querySelector("#hero-media").append(video);
    }
  }
  updateMotion();
  reducedMotion.addEventListener("change", updateMotion);

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function renderProducts() {
    for (const [status, target, empty] of [
      ["available", "#available-products", "#available-empty"],
      ["commission", "#commission-products", "#commission-empty"]
    ]) {
      const container = document.querySelector(target);
      container.replaceChildren();
      const shown = products.filter(product => product.status === status && (selectedCategory === "all" || product.category === selectedCategory));
      document.querySelector(empty).hidden = shown.length > 0;
      for (const product of shown) {
        const card = element("article", "product-card");
        if (product.image) {
          const image = element("img", "product-image");
          image.src = product.image;
          image.alt = product.imageAlt || product.name;
          image.loading = "lazy";
          card.append(image);
        } else {
          const placeholder = element("div", "product-image product-placeholder", "✳");
          placeholder.setAttribute("aria-hidden", "true");
          card.append(placeholder);
        }
        card.append(element("p", "product-status", status === "available" ? "Available now" : "Previous work · commission example"));
        card.append(element("h4", "", product.name));
        if (product.description) card.append(element("p", "", product.description));
        if (product.price) card.append(element("p", "", product.price));
        if (status === "available") {
          const button = element("button", "", basketIds.includes(product.id) ? "Added to basket" : "Add to basket");
          button.disabled = basketIds.includes(product.id);
          button.addEventListener("click", () => {
            basketIds.push(product.id);
            saveBasket();
            renderProducts();
          });
          card.append(button);
        } else {
          const link = element("a", "underlined-link", "Ask about a commission ↗");
          link.href = `mailto:hello@sea-mona.com?subject=${encodeURIComponent(`Commission enquiry: ${product.name}`)}`;
          card.append(link);
        }
        container.append(card);
      }
    }
  }
  function saveBasket() {
    try { localStorage.setItem("sea-mona-basket", JSON.stringify(basketIds)); } catch (_) {}
    renderBasket();
  }
  function renderBasket() {
    document.querySelector("#basket-count").textContent = basketIds.length;
    toggle.setAttribute("aria-label", `Open basket, ${basketIds.length} ${basketIds.length === 1 ? "item" : "items"}`);
    const container = document.querySelector("#basket-items");
    container.replaceChildren();
    basketIds.forEach(id => {
      const row = element("div");
      const product = byId.get(id);
      row.append(element("span", "", product.name));
      const remove = element("button", "", "Remove");
      remove.setAttribute("aria-label", `Remove ${product.name} from basket`);
      remove.addEventListener("click", () => {
        basketIds = basketIds.filter(item => item !== id);
        saveBasket();
        renderProducts();
      });
      row.append(remove);
      container.append(row);
    });
    document.querySelector("#basket-empty").hidden = basketIds.length > 0;
    const enquiry = document.querySelector("#basket-enquiry");
    enquiry.hidden = basketIds.length === 0;
    enquiry.href = `mailto:hello@sea-mona.com?subject=${encodeURIComponent("Sea-Mona basket enquiry")}&body=${encodeURIComponent(`Hello Simona,\n\nI'd like to ask about:\n${basketIds.map(id => `- ${byId.get(id).name}`).join("\n")}\n\nThank you!`)}`;
  }
  function filter(category) {
    selectedCategory = category;
    document.querySelectorAll("[data-filter]").forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  }
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => filter(button.dataset.filter)));
  document.querySelectorAll("[data-category-link]").forEach(link => link.addEventListener("click", () => filter(link.dataset.categoryLink)));
  toggle.addEventListener("click", () => { basket.showModal(); toggle.setAttribute("aria-expanded", "true"); });
  basket.addEventListener("close", () => { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); });
  document.querySelector("#close-basket").addEventListener("click", () => basket.close());
  document.querySelector("#continue-shopping").addEventListener("click", () => basket.close());
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderProducts();
  renderBasket();
})();
