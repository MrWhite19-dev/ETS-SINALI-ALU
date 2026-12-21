// Navigation mobile et année automatique
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

document.querySelectorAll("#year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});


// Envoi de la demande préremplie dans WhatsApp.
const orderForm = document.querySelector("#whatsappOrderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(orderForm);
    const get = (key) => String(data.get(key) || "").trim();
    const error = document.querySelector("#orderFormError");
    if (!get("name") || !get("phone") || !get("service") || !get("details")) {
      error.textContent = "Veuillez remplir les champs obligatoires.";
      return;
    }
    error.textContent = "";
    const message = [
      "Bonjour Ets Sinali Alu, je souhaite demander un devis.",
      "",
      "Nom : " + get("name"),
      "Téléphone : " + get("phone"),
      "Prestation : " + get("service"),
      "Quantité : " + (get("quantity") || "Non précisée"),
      "Dimensions : " + (get("dimensions") || "Non précisées"),
      "Lieu : " + (get("location") || "Non précisé"),
      "",
      "Description : " + get("details")
    ].join("\n");
    const whatsappNumber = "22586560336";
    window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
}
