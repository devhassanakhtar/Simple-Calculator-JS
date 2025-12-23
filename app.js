let keys = document.querySelectorAll(".key");
let result = document.querySelector("#result");

let inputValue = "";

// -----------------
// Mouse Click Evenets
// -----------------

keys.forEach((key) => {
  key.addEventListener("click", (e) => {
    console.log("click");

    let btnValue = e.target.innerText;
    handlebtn(btnValue);
  });
});

// -----------------
// Keyboard Click Evenets
// -----------------

document.addEventListener("keydown", (e) => {
  let key = e.key;

  if ("0123456789+-*/.%".includes(key)) {
    handlebtn(key);
  }

  // Enter = "="
  if (key === "Enter") {
    handlebtn("=");
  }

  if (key === "Backspace") {
    handlebtn("DEL");
  }

  // Escape = AC
  if (key === "Escape") {
    handlebtn("AC");
  }
});

// -----------------
// Function handling
// -----------------

let handlebtn = (btnValue) => {
  const operators = "+-*/";

  switch (btnValue) {
    case "AC":
      inputValue = "";
      result.value = inputValue;
      break;

    case "DEL":
      inputValue = inputValue.substring(0, inputValue.length - 1);
      result.value = inputValue;
      break;

    case "=":
      try {
        inputValue = eval(inputValue);
        result.value = inputValue;
      } catch {
        result.value = "Error";
        inputValue = "";
      }
      break;

    default:
      // Prevent multiple operators in a row
      if (operators.includes(btnValue)) {
        let lastChar = inputValue.slice(-1);
        if (operators.includes(lastChar)) {
          // replace last operator with new one
          inputValue = inputValue.slice(0, -1) + btnValue;
        } else if (inputValue === "") {
          // Optional: prevent starting expression with operator
          return;
        } else {
          inputValue += btnValue;
        }
      } else {
        inputValue += btnValue;
      }
      result.value = inputValue;
      break;
  }
};
