console.log("coucou");
 
document.addEventListener("click", function (event) {
  // Clic sur un bouton +1
  if (event.target.classList.contains("count")) {
    console.log("Click +1");
 
    let btn = event.target;
    // article (sans le point) car c'est une balise, pas une classe
    let article = btn.closest("article");
    let counter = article.querySelector(".value");
    counter.textContent = parseInt(counter.textContent) + 1;
 
    // On met à jour le total après chaque clic
    updateUI();
  }
 
  // Clic sur le bouton reset (id="reset", pas class)
  else if (event.target.id === "reset") {
    console.log("Click reset");
 
    let values = document.querySelectorAll(".value");
    console.log(values);
 
    let index = 0;
    while (index < values.length) {
      values[index].textContent = 0;
      index = index + 1;
    }
 
    // On remet aussi le total à jour
    updateUI();
  }
});
 
// Fonction qui recalcule le total à partir de toutes les .value
function updateUI() {
  let values = document.querySelectorAll(".value");
  let index = 0;
  let total = 0;
 
  while (index < values.length) {
    total = total + parseInt(values[index].textContent);
    index = index + 1;
  }
 
  let totalEl = document.getElementById("total");
  totalEl.textContent = total;
 
  console.log("Total mis à jour :", total);
}