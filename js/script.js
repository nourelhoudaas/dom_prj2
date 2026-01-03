// Attendre que le contenu HTML soit complètement chargé
document.addEventListener("DOMContentLoaded", function () {
  // Sélection des éléments HTML
  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  // Fonction qui génère une couleur aléatoire
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
      console.log(color);
    }

    return color;
  }

  // Événement au clic du bouton
  button.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });
});
