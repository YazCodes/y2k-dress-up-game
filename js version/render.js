let outfits = ["assets/outfit1.png", "assets/outfit2.png"];
let bows = ["assets/bow1.png", "assets/bow2.png"];
let shoes = ["assets/shoe1.png", "assets/shoe2.png"];

let outfitIndex = 0;
let bowIndex = 0;
let shoeIndex = 0;

function changeOutfit() {
  outfitIndex = (outfitIndex + 1) % outfits.length;
  document.getElementById("outfit").src = outfits[outfitIndex];
}

function changeBow() {
  bowIndex = (bowIndex + 1) % bows.length;
  document.getElementById("bow").src = bows[bowIndex];
}

function changeShoes() {
  shoeIndex = (shoeIndex + 1) % shoes.length;
  document.getElementById("shoes").src = shoes[shoeIndex];
}
