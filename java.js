function order(event) {
  event.preventDefault(); // Stop form from submitting

  const payment = document.getElementById("payment").value.trim().toLowerCase();
  const ordername = document.getElementById("ordername").value.trim().toLowerCase();

  const validOrderNames = ["food", "foods", "drink", "drinks", "room", "rooms"];
  const validPayments = ["paypal", "master card", "mastercard", "bank"];

  if (!validOrderNames.includes(ordername)) {
    alert("The order name is unknown");
    return;
  }

  if (!validPayments.includes(payment)) {
    alert("The payment method is unknown");
    return;
  }

  // Set message based on order type
  if (ordername === "room" || ordername === "rooms") {
    localStorage.setItem("message", "Thank you for ordering, your room will be ready soon.");
  } else {
    localStorage.setItem("message", "Thank you for your order!");
  }

  // Redirect
  window.location.href = "ordered.htmll";
}




