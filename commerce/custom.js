
/* Reconstructed storefront integration; load rfq-utils.js first. */
(function () {
  "use strict";

  const RFQ_URL = "https://creatorapp.zohopublic.in/tanya.mishrat044/jollyrx-internal-plant-vault/form-embed/rfq_inquiries/WNOMA99dPwZAqywg7hsBdDGnNyOgyG7hqMSFkyvrBE4XGBEP3dusFPCsjvUgaXfKhUbKdJghqNRumVs3hPyPeF66tpaxYZaYQjUZ";

  const anchorSelector =
    ".product-card-add-to-cart-btn, [data-zs-add-to-cart]";
  const cardSelector = ".product-card, [data-zs-product-id]";

  function openRFQ(nodeId) {
    let url;

    try {
      url = JollyRxUtils.buildRfqUrl(RFQ_URL, nodeId);
    } catch (error) {
      alert(
        "The quote form is not configured. Please contact the store administrator."
      );
      return;
    }

    if (document.querySelector(".jrx-rfq-dialog")) return;

    const dialog = document.createElement("dialog");
    dialog.className = "jrx-rfq-dialog";
    dialog.setAttribute("aria-label", "Request a Quote");

    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", () => dialog.close());

    const frame = document.createElement("iframe");
    frame.src = url;
    frame.title = "Request a Quote";
    frame.referrerPolicy = "no-referrer";

    dialog.append(close, frame);
    dialog.addEventListener("close", () => dialog.remove(), {
      once: true
    });

    document.body.append(dialog);
    dialog.showModal();
  }

  function addRFQButtons() {
    document.querySelectorAll(anchorSelector).forEach((anchor) => {
      const card = anchor.closest(cardSelector);

      if (!card || card.querySelector(".jrx-rfq-button")) return;

      const nodeId = JollyRxUtils.extractNodeId(card.textContent);
      if (!nodeId) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "jrx-rfq-button";
      button.textContent = "Request Quote";
      button.addEventListener("click", () => openRFQ(nodeId));

      card.append(button);
    });
  }

  function init() {
    if (!globalThis.JollyRxUtils) return;

    addRFQButtons();

    new MutationObserver(addRFQButtons).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }
})();
