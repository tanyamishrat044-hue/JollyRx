"use strict";

const RFQ_URL =
  "https://creatorapp.zohopublic.in/tanya.mishrat044/jollyrx-internal-plant-vault/form-embed/rfq_inquiries/WNOMA99dPwZAqywg7hsBdDGnNyOgyG7hqMSFkyvrBE4XGBEP3dusFPCsjvUgaXfKhUbKdJghqNRumVs3hPyPeF66tpaxYZaYQjUZ";

// Synthetic catalogue synchronized with Zoho Creator Plant Vault

const nodes = [
  {
    id: "NODE-BD-01",
    form: "Tablet",
    certification: "WHO-GMP (Demo)",
    moq: 5000,
    active: true
  },
  {
    id: "NODE-BD-02",
    form: "Syrup",
    certification: "Schedule M (Demo)",
    moq: 10000,
    active: true
  },
  {
    id: "NODE-BD-03",
    form: "Capsule",
    certification: "WHO-GMP (Demo)",
    moq: 8000,
    active: true
  },
  {
    id: "NODE-BD-04",
    form: "Capsule",
    certification: "Example GMP",
    moq: 1000,
    active: false
  }
];

const catalog = document.querySelector("#catalog");
const dialog = document.querySelector("#rfq");

// Open RFQ form with prefilled masked node ID

function openQuoteForm(nodeId) {
  let url;

  try {
    url = JollyRxUtils.buildRfqUrl(RFQ_URL, nodeId);
  } catch {
    alert("Unable to configure the quote form.");
    return;
  }

  dialog.replaceChildren();
  dialog.setAttribute("aria-label", "Request a Quote");

  // Close button

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close";
  close.setAttribute("aria-label", "Close RFQ form");

  close.addEventListener("click", () => dialog.close());

  // Embedded Zoho Creator RFQ form

  const frame = document.createElement("iframe");

  frame.src = url;
  frame.title = "JollyRx Request a Quote form";
  frame.style.width = "100%";
  frame.style.height = "72vh";
  frame.style.border = "0";
  frame.style.display = "block";
  frame.style.borderRadius = "10px";

  dialog.append(close, frame);

  if (!dialog.open) {
    dialog.showModal();
  }
}

// Render only active manufacturing nodes

for (const node of nodes.filter(item => item.active)) {
  const card = document.createElement("article");
  card.className = "product-card";

  // Masked manufacturing node ID

  const title = document.createElement("h2");
  title.textContent = node.id;

  // Manufacturing capabilities

  const details = document.createElement("dl");

  for (const [key, value] of [
    ["Dosage form", node.form],
    ["Certification", node.certification],
    ["MOQ", node.moq.toLocaleString("en-IN")]
  ]) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");

    dt.textContent = key;
    dd.textContent = value;

    row.append(dt, dd);
    details.append(row);
  }

  // Request quotation button

  const button = document.createElement("button");

  button.type = "button";
  button.textContent = "Request Quote";

  button.addEventListener("click", () => {
    openQuoteForm(node.id);
  });

  card.append(title, details, button);
  catalog.append(card);
}