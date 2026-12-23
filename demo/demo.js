
"use strict";

const RFQ_URL =
  "https://creatorapp.zohopublic.in/tanya.mishrat044/jollyrx-internal-plant-vault/form-embed/rfq_inquiries/WNOMA99dPwZAqywg7hsBdDGnNyOgyG7hqMSFkyvrBE4XGBEP3dusFPCsjvUgaXfKhUbKdJghqNRumVs3hPyPeF66tpaxYZaYQjUZ";

const nodes = [
  { id: "NODE-BD-01", form: "Tablet", certification: "Example GMP", moq: 1000, active: true },
  { id: "NODE-BD-02", form: "Capsule", certification: "Example GMP", moq: 2000, active: true },
  { id: "NODE-BD-03", form: "Oral liquid", certification: "Example GMP", moq: 500, active: true },
  { id: "NODE-BD-04", form: "Capsule", certification: "Example GMP", moq: 1000, active: false }
];

const catalog = document.querySelector("#catalog");
const dialog = document.querySelector("#rfq");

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

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close";
  close.addEventListener("click", () => dialog.close());

  const frame = document.createElement("iframe");
  frame.src = url;
  frame.title = "JollyRx Request a Quote form";
  frame.style.width = "min(80vw, 800px)";
  frame.style.height = "70vh";
  frame.style.border = "0";

  dialog.append(close, frame);

  if (!dialog.open) dialog.showModal();
}

for (const node of nodes.filter(item => item.active)) {
  const card = document.createElement("article");
  card.className = "product-card";

  const title = document.createElement("h2");
  title.textContent = node.id;

  const details = document.createElement("dl");

  for (const [key, value] of [
    ["Dosage form", node.form],
    ["Certification", node.certification],
    ["MOQ", node.moq.toLocaleString()]
  ]) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");

    dt.textContent = key;
    dd.textContent = value;
    row.append(dt, dd);
    details.append(row);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Request Quote";
  button.addEventListener("click", () => openQuoteForm(node.id));

  card.append(title, details, button);
  catalog.append(card);
}
