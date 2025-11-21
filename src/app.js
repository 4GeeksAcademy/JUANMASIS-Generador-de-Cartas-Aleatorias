
window.onload = () => {
  const card = document.getElementById("card");
  const topCorner = card.querySelector(".top");
  const bottomCorner = card.querySelector(".bottom");
  const valueDiv = card.querySelector(".value");

  const suits = ["spade", "club", "heart", "diamond"];
  const symbols = ["♠", "♣", "♥", "♦"];
  const values = ["A","2","3","4","5","6","7",
                  "8","9","10","J","Q","K"];

  function generateCard() {
    const s = Math.floor(Math.random() * suits.length);
    const v = Math.floor(Math.random() * values.length);

    card.className = "card-custom " + suits[s];

    topCorner.textContent = symbols[s];
    bottomCorner.textContent = symbols[s];
    valueDiv.textContent = values[v];
  }

  generateCard(); // carta al refrescar
};