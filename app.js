const btns = document.querySelectorAll(".btn");
const screen = document.querySelector(".screen");
const unit = document.querySelector(".unit");

let expre = "";

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

    if (value === "=") {
      try {
        expre = eval(expre); // evaluate the string
        unit.textContent = expre;
      } catch {
        unit.textContent = "Error";
        expre = "";
      }
    } else if (value === "X") {
      expre = expre.slice(0, -1); // backspace
      unit.textContent = expre || "0";
    } else if (value === "C") {
      expre = "";
      unit.textContent = "0"; // clear screen
    } else {
      expre += value; // add button text
      unit.textContent = expre;
    }
    });
});