const form = document.querySelector("#form");
const thankYou = document.querySelector(".thank-you");
const orderAgain = document.querySelector(".order-again");
const ordersList = [];

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  dataObject.toppings = data.getAll("toppings");
  ordersList.push(dataObject);
  console.log(ordersList);
  form.reset();
  form.style.display = "none";
  thankYou.style.display = "block";
}

form.addEventListener("submit", onFormSubmit);
function showForm() {
  form.style.display = "block";
  thankYou.style.display = "none";
}
orderAgain.addEventListener("click", showForm);
