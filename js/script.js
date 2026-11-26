// ===== Shopping cart - DOM events =====

// Total price element
const totalElement = document.querySelector(".total");

// Each product = the inner ".card-body" that holds price, quantity and icons
// (the outer wrapper is also a ".card-body", so we go through ".card")
const products = document.querySelectorAll(".card .card-body");

// ----- 4. Total price: sum of (unit price x quantity) for every product still in the cart -----
function updateTotal() {
  let total = 0;
  const remaining = document.querySelectorAll(".card .card-body");

  remaining.forEach(function (product) {
    const unitPrice = parseFloat(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalElement.textContent = " " + total + " $ ";
}

products.forEach(function (product) {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantityEl = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");

  // ----- 1. "+" button: add one -----
  plusBtn.addEventListener("click", function () {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  // ----- 1. "-" button: remove one (never below 0) -----
  minusBtn.addEventListener("click", function () {
    const quantity = parseInt(quantityEl.textContent);
    if (quantity > 0) {
      quantityEl.textContent = quantity - 1;
      updateTotal();
    }
  });

  // ----- 2. Trash button: delete the whole product from the cart -----
  deleteBtn.addEventListener("click", function () {
    const productWrapper = product.closest(".card").parentElement;
    productWrapper.remove();
    updateTotal();
  });

  // ----- 3. Heart button: like / unlike (black <-> red) -----
  heartBtn.addEventListener("click", function () {
    if (heartBtn.style.color === "red") {
      heartBtn.style.color = "black";
    } else {
      heartBtn.style.color = "red";
    }
  });
});

// Show the starting total
updateTotal();
