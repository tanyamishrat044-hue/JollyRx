"use strict";
// Local simulation only: fictional data, no personal data or network requests.
const nodes = [
  {id:"NODE-BD-01", form:"Tablet", certification:"Example GMP", moq:1000, active:true},
  {id:"NODE-BD-02", form:"Capsule", certification:"Example GMP", moq:2000, active:true},
  {id:"NODE-BD-03", form:"Oral liquid", certification:"Example GMP", moq:500, active:true},
  {id:"NODE-BD-04", form:"Capsule", certification:"Example GMP", moq:1000, active:false}
];
const catalog = document.querySelector("#catalog");
const dialog = document.querySelector("#rfq");
const form = document.querySelector("#quoteForm");
const result = document.querySelector("#result");
for (const node of nodes.filter(n => n.active)) {
  const card = document.createElement("article");
  card.className = "product-card";
  const title = document.createElement("h2");
  title.textContent = node.id;
  const list = document.createElement("dl");
  for (const [key,value] of [["Dosage form",node.form],["Certification",node.certification],["MOQ",node.moq.toLocaleString()]]) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = key; dd.textContent = value;
    row.append(dt,dd); list.append(row);
  }
  const button = document.createElement("button");
  button.type = "button"; button.textContent = "Request quote";
  button.addEventListener("click", () => {
    form.reset(); result.textContent = "";
    form.elements.node.value = JollyRxUtils.extractNodeId(title.textContent);
    dialog.showModal();
  });
  card.append(title,list,button); catalog.append(card);
}
document.querySelector("#close").addEventListener("click", () => dialog.close());
form.addEventListener("submit", event => {
  event.preventDefault();
  const matches = nodes.filter(n => n.active && n.id === form.elements.node.value);
  const qty = Number(form.elements.quantity.value);
  if (matches.length !== 1) result.textContent = "Invalid or inactive masked node ID.";
  else if (!Number.isSafeInteger(qty) || qty <= 0) result.textContent = "Target quantity must be a positive whole number.";
  else result.textContent = "Validation passed. A real deployment would create a new inquiry. This demo does not save or send anything.";
});
