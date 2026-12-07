const billingToggle = document.querySelector(".billing-toggle");
const prices = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note[data-monthly-note]");
const monthlyLabel = document.querySelector("#monthly-label");
const yearlyLabel = document.querySelector("#yearly-label");

function setBillingCycle(isYearly) {
  billingToggle.setAttribute("aria-pressed", String(isYearly));
  billingToggle.setAttribute(
    "aria-label",
    isYearly ? "Switch to monthly billing" : "Switch to yearly billing",
  );
  monthlyLabel.classList.toggle("is-selected", !isYearly);
  yearlyLabel.classList.toggle("is-selected", isYearly);

  prices.forEach((price) => {
    price.classList.add("is-changing");
    price.textContent = price.dataset[isYearly ? "yearly" : "monthly"];
    requestAnimationFrame(() => price.classList.remove("is-changing"));
  });

  billingNotes.forEach((note) => {
    note.textContent = note.dataset[isYearly ? "yearlyNote" : "monthlyNote"];
  });

}

billingToggle.addEventListener("click", () => {
  setBillingCycle(billingToggle.getAttribute("aria-pressed") !== "true");
});
