let hight = document.getElementById("hight");
let weight = document.getElementById("weight");
let btn = document.getElementById("btn");
let score = document.getElementById("score");
let result = document.getElementById("result");

btn.addEventListener("click", function () {
  let newHight = parseFloat(hight.value);
  let newweight = parseFloat(weight.value);
  newHight = newHight / 100;
  let sqrHight = newHight * newHight;

  let BMI = newweight / sqrHight;
  let finalBMI = parseFloat(BMI.toFixed(2));
  console.log(BMI.toFixed(2));

  score.textContent = BMI.toFixed(2);
  result.style.display = "block";

  if (finalBMI < 18.6) {
    score.style.color = "#FF7601";
    console.log("hi");
  } else if (finalBMI < 24.9) {
    score.style.color = "#5CB338";
    console.log("hi");
  } else {
    score.style.color = "#ED3500";
  }
});

let form = document.getElementById("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
});
