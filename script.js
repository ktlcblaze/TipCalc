function calculateTip() {
  // Get input values
  let mealCost = document.getElementById("mealCost").value;
  let tipPercent = document.getElementById("tipPercent").value;

  // Convert to numbers
  mealCost = parseFloat(mealCost);
  tipPercent = parseFloat(tipPercent);

  // Validate input
  if (isNaN(mealCost) || isNaN(tipPercent)) {
    alert("Please enter valid numbers");
    return;
  }

  // Calculate tip and total
  let tipAmount = mealCost * (tipPercent / 100);
  let total = mealCost + tipAmount;

  // Display results
  document.getElementById("tipAmount").textContent =
    "Tip: $" + tipAmount.toFixed(2);

  document.getElementById("totalAmount").textContent =
    "Total: $" + total.toFixed(2);
}