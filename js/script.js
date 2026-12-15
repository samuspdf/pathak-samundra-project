const calculateButton = document.getElementById("calculateBtn");

function formatMoney(amount, currency) {
  if (currency === "NPR") {
    return "Rs " + amount.toFixed(0);
  } else {
    return "$" + amount.toFixed(2);
  }
}

function isBadNumber(text) {
  const number = Number(text);
  if (text === "" || isNaN(number) || number < 0) {
    return true;
  } else {
    return false;
  }
}

function calculate() {
  const daysInput = document.getElementById("numDays");
  const spendingInput = document.getElementById("dailySpending");
  const budgetInput = document.getElementById("totalBudget");
  const currency = document.getElementById("currency").value;
  const message = document.getElementById("message");
  const dayList = document.getElementById("dayList");

  dayList.textContent = "";
  message.classList.remove("error", "over", "under");
  daysInput.classList.remove("invalid");
  spendingInput.classList.remove("invalid");
  budgetInput.classList.remove("invalid");

  let hasError = false;

  const days = Number(daysInput.value);
  if (isBadNumber(daysInput.value) || days < 1 || days > 60 || days % 1 !== 0) {
    daysInput.classList.add("invalid");
    hasError = true;
  }

  if (isBadNumber(spendingInput.value)) {
    spendingInput.classList.add("invalid");
    hasError = true;
  }

  if (isBadNumber(budgetInput.value)) {
    budgetInput.classList.add("invalid");
    hasError = true;
  }

  if (hasError) {
    message.textContent = "Check the boxes outlined in dark blue. Days has to be a whole number from 1 to 60, and spending and budget can't be blank or negative.";
    message.classList.add("error");
  } else {
    const dailySpending = Number(spendingInput.value);
    const budget = Number(budgetInput.value);

    const totalCost = days * dailySpending;
    const leftOver = budget - totalCost;

    let runningTotal = 0;
    for (let day = 1; day <= days; day++) {
      runningTotal = runningTotal + dailySpending;

      const item = document.createElement("li");
      item.textContent = "Day " + day + ": " + formatMoney(dailySpending, currency) + " (total so far: " + formatMoney(runningTotal, currency) + ")";

      if (runningTotal > budget) {
        item.classList.add("over-budget");
      }

      dayList.appendChild(item);
    }

    if (leftOver < 0) {
      message.textContent = "The trek costs " + formatMoney(totalCost, currency) + ". That is " + formatMoney(leftOver * -1, currency) + " over your budget.";
      message.classList.add("over");
    } else {
      message.textContent = "The trek costs " + formatMoney(totalCost, currency) + ". You have " + formatMoney(leftOver, currency) + " left over.";
      message.classList.add("under");
    }
  }
}

calculateButton.addEventListener("click", calculate);
