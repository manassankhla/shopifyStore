export function createProductWidgetHtml() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      :root {
        color-scheme: light dark;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: transparent;
        color: #f6f6f6;
      }

      main {
        padding: 8px;
      }

      .shell {
        border-radius: 16px;
        background: #222;
        padding: 10px;
      }

      .header {
        align-items: center;
        display: flex;
        gap: 12px;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .eyebrow {
        color: #a3a3a3;
        font-size: 12px;
        font-weight: 650;
        margin: 0 0 2px;
      }

      h1 {
        font-size: 17px;
        line-height: 1.2;
        margin: 0;
      }

      .controls {
        display: flex;
        gap: 8px;
      }

      button {
        align-items: center;
        background: #333;
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 999px;
        color: #f6f6f6;
        cursor: pointer;
        display: inline-flex;
        font-size: 20px;
        height: 34px;
        justify-content: center;
        line-height: 1;
        width: 34px;
      }

      .carousel {
        display: grid;
        gap: 12px;
        grid-auto-columns: minmax(240px, 276px);
        grid-auto-flow: column;
        overflow-x: auto;
        overscroll-behavior-inline: contain;
        padding-bottom: 2px;
        scroll-snap-type: inline mandatory;
        scrollbar-width: none;
      }

      .carousel::-webkit-scrollbar {
        display: none;
      }

      .card {
        background: #202020;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        min-width: 0;
        overflow: hidden;
        scroll-snap-align: start;
      }

      .media {
        background: #f7f7f7;
        position: relative;
      }

      .image {
        aspect-ratio: 1.35 / 1;
        display: block;
        object-fit: cover;
        width: 100%;
      }

      .badge {
        background: rgba(0, 0, 0, 0.72);
        border-radius: 999px;
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        padding: 5px 8px;
        position: absolute;
        right: 8px;
        top: 8px;
      }

      .content {
        display: grid;
        gap: 9px;
        padding: 12px;
      }

      h2 {
        display: -webkit-box;
        font-size: 15px;
        line-height: 1.25;
        margin: 0;
        min-height: 38px;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }

      .brand {
        color: #a3a3a3;
        font-size: 12px;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .tags {
        display: flex;
        gap: 6px;
        min-height: 25px;
        overflow: hidden;
      }

      .tag {
        background: #3d3d3d;
        border-radius: 7px;
        color: #e8e8e8;
        flex: 0 0 auto;
        font-size: 11px;
        padding: 5px 7px;
      }

      .footer {
        align-items: stretch;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-top: 10px;
      }

      .price {
        font-size: 19px;
        font-weight: 800;
      }

      .actions {
        display: flex;
        gap: 7px;
      }

      a,
      .action-button {
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 8px;
        color: #f6f6f6;
        flex: 1 1 0;
        font-size: 13px;
        font-weight: 700;
        padding: 9px 11px;
        text-align: center;
        text-decoration: none;
      }

      .action-button {
        background: transparent;
        cursor: pointer;
        height: auto;
        justify-content: center;
        line-height: 1.2;
        width: auto;
      }

      .primary-action {
        background: #f6f6f6;
        color: #202020;
      }

      .empty {
        color: #cfcfcf;
        margin: 0;
        padding: 18px;
      }

      .detail {
        display: grid;
        gap: 14px;
        grid-template-columns: minmax(0, 1fr) minmax(230px, 0.78fr);
      }

      .gallery {
        display: grid;
        gap: 10px;
        grid-template-columns: minmax(0, 1fr) 96px;
      }

      .hero-image,
      .thumb-image {
        background: #f7f7f7;
        display: block;
        object-fit: cover;
        width: 100%;
      }

      .hero-image {
        aspect-ratio: 1.22 / 1;
        border-radius: 14px;
      }

      .thumbs {
        display: grid;
        gap: 10px;
      }

      .thumb-image {
        aspect-ratio: 1 / 1;
        border-radius: 10px;
      }

      .detail-copy {
        align-self: center;
        display: grid;
        gap: 12px;
      }

      .detail-title {
        font-size: 24px;
        line-height: 1.08;
        margin: 0;
      }

      .detail-description {
        color: #c9c9c9;
        display: -webkit-box;
        font-size: 13px;
        line-height: 1.45;
        margin: 0;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
      }

      .detail-actions {
        display: flex;
        gap: 8px;
      }

      .cart {
        margin-top: 12px;
      }

      .cart-list {
        display: grid;
        gap: 10px;
      }

      .cart-line {
        align-items: center;
        background: #1c1c1c;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        display: grid;
        gap: 10px;
        grid-template-columns: 58px minmax(0, 1fr) auto;
        padding: 8px;
      }

      .cart-image {
        aspect-ratio: 1 / 1;
        background: #f7f7f7;
        border-radius: 8px;
        object-fit: cover;
        width: 100%;
      }

      .cart-title {
        font-size: 13px;
        font-weight: 750;
        margin: 0;
      }

      .cart-meta {
        color: #a3a3a3;
        font-size: 12px;
        margin: 3px 0 0;
      }

      .quantity {
        align-items: center;
        display: flex;
        gap: 6px;
        justify-content: flex-end;
      }

      .cart-button {
        background: #333;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 8px;
        color: #f6f6f6;
        cursor: pointer;
        font-size: 13px;
        font-weight: 750;
        height: 30px;
        width: 30px;
      }

      .remove-button {
        width: auto;
      }

      .cart-footer {
        align-items: center;
        display: flex;
        gap: 12px;
        justify-content: space-between;
        margin-top: 12px;
      }

      .cart-total {
        font-size: 18px;
        font-weight: 850;
      }

      @media (max-width: 520px) {
        main {
          padding: 10px;
        }

        .header {
          align-items: flex-start;
        }

        .carousel {
          grid-auto-columns: minmax(235px, 86%);
        }

        .detail {
          grid-template-columns: 1fr;
        }

        .gallery {
          grid-template-columns: 1fr 76px;
        }
      }
    </style>
  </head>
  <body>
    <main id="root"></main>
    <script>
      const root = document.getElementById("root");
      const CART_ID_STORAGE_KEY = "shopify:mcp:cart-id";
      let currentProducts = [];
      let currentCart = null;
      let attemptedCartRestore = false;

      function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, (char) => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char]);
      }

      function getProducts() {
        const openai = window.openai ?? {};
        const sources = [
          openai.toolOutput,
          openai.widgetData,
          openai.structuredContent,
          openai.toolResponse?.structuredContent,
          openai.toolResponseMetadata?.call_tool_result?.structuredContent,
          openai.toolResponseMetadata?.mcp_tool_result?.structuredContent,
        ];

        for (const source of sources) {
          if (Array.isArray(source?.products)) {
            return source.products;
          }

          if (Array.isArray(source?._meta?.products)) {
            return source._meta.products;
          }
        }

        return [];
      }

      function getCartPayload(source) {
        if (source?.cart) {
          return source.cart;
        }

        if (source?._meta?.cart) {
          return source._meta.cart;
        }

        return null;
      }

      function getCartFromGlobals() {
        const openai = window.openai ?? {};
        const sources = [
          openai.toolOutput,
          openai.widgetData,
          openai.structuredContent,
          openai.toolResponse?.structuredContent,
          openai.toolResponseMetadata?.call_tool_result?.structuredContent,
          openai.toolResponseMetadata?.mcp_tool_result?.structuredContent,
        ];

        for (const source of sources) {
          const cart = getCartPayload(source);

          if (cart) {
            return cart;
          }
        }

        return null;
      }

      function getStoredCartId() {
        try {
          return window.localStorage?.getItem(CART_ID_STORAGE_KEY) || "";
        } catch {
          return "";
        }
      }

      function setStoredCartId(cartId) {
        try {
          if (cartId) {
            window.localStorage?.setItem(CART_ID_STORAGE_KEY, cartId);
          } else {
            window.localStorage?.removeItem(CART_ID_STORAGE_KEY);
          }
        } catch {}
      }

      function money(value) {
        const numeric = Number(value);

        if (Number.isFinite(numeric)) {
          return "$" + numeric.toFixed(2);
        }

        return value ? "$" + escapeHtml(value) : "See price";
      }

      function notifyHeight() {
        window.openai?.notifyIntrinsicHeight?.(document.body.scrollHeight);
      }

      async function callTool(name, args) {
        if (!window.openai?.callTool) {
          throw new Error("Tool calls are not available in this ChatGPT client.");
        }

        const result = await window.openai.callTool(name, args);
        const cart =
          getCartPayload(result?.structuredContent) ??
          getCartPayload(result) ??
          getCartPayload(result?._meta);

        if (cart?.id) {
          currentCart = cart;
          setStoredCartId(cart.id);
          renderProductsAndCart();
        }

        return result;
      }

      async function addProductToCart(productIndex) {
        const product = currentProducts[productIndex];

        if (!product) {
          return;
        }

        const merchandiseId = product.variantGid || product.variantId;
        const cartId = getStoredCartId();
        await callTool("add_to_cart", {
          merchandiseId,
          cartId: cartId || undefined,
          quantity: 1,
        });
      }

      async function updateLine(lineIndex, quantity) {
        const line = currentCart?.lines?.[lineIndex];

        if (!currentCart?.id || !line) {
          return;
        }

        await callTool("update_cart_quantity", {
          cartId: currentCart.id,
          lineId: line.id,
          quantity,
        });
      }

      async function removeLine(lineIndex) {
        const line = currentCart?.lines?.[lineIndex];

        if (!currentCart?.id || !line) {
          return;
        }

        await callTool("remove_from_cart", {
          cartId: currentCart.id,
          lineId: line.id,
        });
      }

      function scrollCarousel(direction) {
        const carousel = document.querySelector(".carousel");

        if (!carousel) {
          return;
        }

        carousel.scrollBy({
          left: direction * Math.round(carousel.clientWidth * 0.86),
          behavior: "smooth",
        });
      }

      function getImages(product) {
        const images = Array.isArray(product.images) ? product.images : [];
        const allImages = [product.image, ...images].filter(Boolean);
        return [...new Set(allImages)].slice(0, 3);
      }

      function renderProductDetail(product) {
        const title = escapeHtml(product.title);
        const brand = escapeHtml(product.brand || "Shopify");
        const description = escapeHtml(product.description || "No description is available for this product.");
        const handle = product.handle ?? "";
        const productUrl = escapeHtml(product.productUrl || ("https://manas-testing.myshopify.com/products/" + encodeURIComponent(handle)));
        const tags = Array.isArray(product.tags) ? product.tags.slice(0, 4) : [];
        const images = getImages(product);
        const mainImage = escapeHtml(images[0] || product.image || "");
        const thumbs = images.slice(1, 3);

        root.innerHTML =
          '<section class="shell detail">' +
            '<div class="gallery">' +
              (mainImage ? '<img class="hero-image" src="' + mainImage + '" alt="' + title + '" />' : '<div class="hero-image"></div>') +
              '<div class="thumbs">' +
                thumbs.map((image, index) => '<img class="thumb-image" src="' + escapeHtml(image) + '" alt="' + title + ' image ' + (index + 2) + '" />').join("") +
              '</div>' +
            '</div>' +
            '<div class="detail-copy">' +
              '<div><p class="eyebrow">' + brand + '</p><h1 class="detail-title">' + title + '</h1></div>' +
              '<p class="detail-description">' + description + '</p>' +
              '<div class="tags">' + tags.map((tag) => '<span class="tag">' + escapeHtml(tag) + '</span>').join("") + '</div>' +
              '<div><span class="price">' + money(product.price) + '</span></div>' +
              '<div class="detail-actions"><a href="' + productUrl + '" target="_blank" rel="noopener noreferrer">View product</a><button class="action-button primary-action" type="button" data-add-index="0">Add to Cart</button></div>' +
            '</div>' +
          '</section>';

        for (const image of root.querySelectorAll("img")) {
          image.addEventListener("load", notifyHeight, { once: true });
        }

        notifyHeight();
      }

      function renderCart() {
        if (!currentCart) {
          return "";
        }

        const lines = Array.isArray(currentCart.lines) ? currentCart.lines : [];
        const checkoutUrl = escapeHtml(currentCart.checkoutUrl || "");

        return '<section class="shell cart">' +
          '<div class="header"><div><p class="eyebrow">Cart</p><h1>' + (lines.length ? 'Your cart' : 'Your cart is empty') + '</h1></div></div>' +
          '<div class="cart-list">' +
            lines.map((line, index) => {
              const image = escapeHtml(line.image || "");
              const title = escapeHtml(line.title);
              const variant = line.variantTitle && line.variantTitle !== "Default Title" ? escapeHtml(line.variantTitle) : "";

              return '<div class="cart-line">' +
                (image ? '<img class="cart-image" src="' + image + '" alt="' + title + '" />' : '<div class="cart-image"></div>') +
                '<div><p class="cart-title">' + title + '</p><p class="cart-meta">' + variant + ' ' + money(line.lineTotal) + '</p></div>' +
                '<div class="quantity">' +
                  '<button class="cart-button" type="button" data-line-dec="' + index + '">-</button>' +
                  '<span>' + line.quantity + '</span>' +
                  '<button class="cart-button" type="button" data-line-inc="' + index + '">+</button>' +
                  '<button class="cart-button remove-button" type="button" data-line-remove="' + index + '">Remove</button>' +
                '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
          '<div class="cart-footer"><span class="cart-total">Total ' + money(currentCart.total) + '</span>' +
            (checkoutUrl ? '<a class="primary-action" href="' + checkoutUrl + '" target="_blank" rel="noopener noreferrer">Checkout</a>' : '') +
          '</div>' +
        '</section>';
      }

      function bindActions() {
        for (const button of root.querySelectorAll("button[data-add-index]")) {
          button.addEventListener("click", () => addProductToCart(Number(button.dataset.addIndex)));
        }

        for (const button of root.querySelectorAll("button[data-line-inc]")) {
          button.addEventListener("click", () => {
            const line = currentCart?.lines?.[Number(button.dataset.lineInc)];
            if (line) updateLine(Number(button.dataset.lineInc), line.quantity + 1);
          });
        }

        for (const button of root.querySelectorAll("button[data-line-dec]")) {
          button.addEventListener("click", () => {
            const line = currentCart?.lines?.[Number(button.dataset.lineDec)];
            if (line) updateLine(Number(button.dataset.lineDec), line.quantity - 1);
          });
        }

        for (const button of root.querySelectorAll("button[data-line-remove]")) {
          button.addEventListener("click", () => removeLine(Number(button.dataset.lineRemove)));
        }
      }

      function renderProductsAndCart() {
        const products = currentProducts;
        let productHtml = "";

        if (!products.length) {
          productHtml = '<section class="shell"><p class="empty">No products to show.</p></section>';
        } else if (products.length === 1) {
          renderProductDetail(products[0]);
          root.insertAdjacentHTML("beforeend", renderCart());
          bindActions();
          notifyHeight();
          return;
        } else {
          productHtml =
            '<section class="shell">' +
              '<div class="header">' +
                '<div><p class="eyebrow">Shopify catalog</p><h1>Featured products</h1></div>' +
                '<div class="controls">' +
                  '<button type="button" aria-label="Previous products" data-dir="-1">&lsaquo;</button>' +
                  '<button type="button" aria-label="Next products" data-dir="1">&rsaquo;</button>' +
                '</div>' +
              '</div>' +
              '<div class="carousel">' +
                products.map((product, index) => {
                  const title = escapeHtml(product.title);
                  const image = escapeHtml(product.image);
                  const brand = escapeHtml(product.brand || "Shopify");
                  const handle = product.handle ?? "";
                  const productUrl = escapeHtml(product.productUrl || ("https://manas-testing.myshopify.com/products/" + encodeURIComponent(handle)));
                  const tags = Array.isArray(product.tags) ? product.tags.slice(0, 3) : [];

                  return '<article class="card">' +
                    '<div class="media">' +
                      (image ? '<img class="image" src="' + image + '" alt="' + title + '" />' : '<div class="image"></div>') +
                      '<span class="badge">' + money(product.price) + '</span>' +
                    '</div>' +
                    '<div class="content">' +
                      '<div><h2>' + title + '</h2><p class="brand">' + brand + '</p></div>' +
                      '<div class="tags">' + tags.map((tag) => '<span class="tag">' + escapeHtml(tag) + '</span>').join("") + '</div>' +
                      '<div class="footer"><span class="price">' + money(product.price) + '</span><div class="actions"><a href="' + productUrl + '" target="_blank" rel="noopener noreferrer">View</a><button class="action-button primary-action" type="button" data-add-index="' + index + '">Add to Cart</button></div></div>' +
                    '</div>' +
                  '</article>';
                }).join("") +
              '</div>' +
            '</section>';
        }

        root.innerHTML = productHtml + renderCart();

        for (const button of root.querySelectorAll("button[data-dir]")) {
          button.addEventListener("click", () => scrollCarousel(Number(button.dataset.dir)));
        }

        bindActions();

        for (const image of root.querySelectorAll("img")) {
          image.addEventListener("load", notifyHeight, { once: true });
        }

        notifyHeight();
      }

      function render() {
        currentProducts = getProducts();
        currentCart = getCartFromGlobals() ?? currentCart;
        renderProductsAndCart();

        if (!currentCart && !attemptedCartRestore && getStoredCartId()) {
          attemptedCartRestore = true;
          callTool("view_cart", { cartId: getStoredCartId() }).catch(() => {});
        }
      }

      window.addEventListener("openai:set_globals", render, { passive: true });
      render();
    </script>
  </body>
</html>`;
}
